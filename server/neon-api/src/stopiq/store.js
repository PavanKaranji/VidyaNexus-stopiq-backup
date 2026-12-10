const crypto = require("node:crypto");
const { fail, hash, canonical } = require("./core");
const values = (s) => [s.tenantId, s.branchId];
const number = (value) => {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 0) fail(503, "invalid_revision");
  return n;
};
class PgStopiqStore {
  constructor(withClient) {
    this.withClient = withClient;
  }
  async transaction(action) {
    return this.withClient(async (client) => {
      await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ");
      try {
        const result = await action(new Tx(client));
        await client.query("COMMIT");
        return result;
      } catch (error) {
        await client.query("ROLLBACK");
        if (["40001", "40P01", "55P03"].includes(error.code))
          fail(503, "transaction_retry");
        throw error;
      }
    });
  }
  async authorize(key, secret, s, capability) {
    return this.withClient(async (c) => {
      const row = (
        await c.query(
          `SELECT k.*, EXISTS(SELECT 1 FROM stopiq_credential_scopes x WHERE x.key_id=k.key_id AND x.organization_id=$2::uuid AND x.branch_id=$3::uuid) AS allowed
        FROM stopiq_service_credentials k WHERE k.key_id=$1 AND k.not_before<=now() AND k.expires_at>now() AND k.revoked_at IS NULL`,
          [key, ...values(s)],
        )
      ).rows[0];
      const digest = hash(secret);
      if (
        !row ||
        !crypto.timingSafeEqual(
          Buffer.from(row.secret_hash, "hex"),
          Buffer.from(digest, "hex"),
        )
      )
        fail(401, "invalid_credential");
      if (!row.allowed || !row.capabilities.includes(capability))
        fail(403, "scope_denied");
      return row.principal_id;
    });
  }
  async rate(principal, limit = 300) {
    return this.withClient(async (c) => {
      const { rows } = await c.query(
        `INSERT INTO stopiq_rate_limits(principal,window_start,requests) VALUES($1,date_trunc('minute',now()),1)
       ON CONFLICT(principal) DO UPDATE SET window_start=date_trunc('minute',now()),requests=CASE WHEN stopiq_rate_limits.window_start=date_trunc('minute',now()) THEN stopiq_rate_limits.requests+1 ELSE 1 END RETURNING requests`,
        [principal],
      );
      if (rows[0].requests > limit) fail(429, "rate_limited");
    });
  }
  async audit(s, principal, operation, outcome) {
    return this.withClient((c) =>
      c.query(
        "INSERT INTO stopiq_audit(organization_id,branch_id,principal_id,operation,outcome) VALUES($1,$2,$3,$4,$5)",
        [
          s?.tenantId ?? null,
          s?.branchId ?? null,
          principal ?? null,
          operation,
          outcome,
        ],
      ),
    );
  }
  async claim(owner, batch = 20, identityOnly = false) {
    return this.withClient(
      async (c) =>
        (
          await c.query(
            `WITH ready AS (
      SELECT event_id FROM stopiq_outbox WHERE (SELECT capture_enabled FROM stopiq_control WHERE singleton)
      AND (NOT $3::boolean OR entity='identity') AND ((status='pending' AND next_attempt_at<=now()) OR (status='leased' AND lease_until<now()))
      ORDER BY created_at,event_id LIMIT $2 FOR UPDATE SKIP LOCKED)
      UPDATE stopiq_outbox o SET status='leased',attempts=attempts+1,lease_owner=$1,lease_until=now()+interval '2 minutes'
      FROM ready WHERE o.event_id=ready.event_id RETURNING o.*`,
            [owner, batch, identityOnly],
          )
        ).rows,
    );
  }
  async settle(event, owner, status, code, delaySeconds) {
    return this.withClient((c) =>
      c.query(
        `UPDATE stopiq_outbox SET status=$3,last_error_code=$4,
      delivered_at=CASE WHEN $3='delivered' THEN now() ELSE NULL END,next_attempt_at=now()+make_interval(secs=>$5),lease_owner=NULL,lease_until=NULL
      WHERE event_id=$1 AND lease_owner=$2 AND status='leased'`,
        [event.event_id, owner, status, code, delaySeconds],
      ),
    );
  }
}
class Tx {
  constructor(client) {
    this.c = client;
  }
  async rows(sql, args) {
    return (await this.c.query(sql, args)).rows;
  }
  async authorizeCredential(key, secret, s, capability) {
    // Lock both grant-bearing rows until commit; revocation/capability/scope changes serialize here.
    const row = (
      await this.rows(
        `SELECT k.* FROM stopiq_service_credentials k
      WHERE k.key_id=$1 FOR SHARE OF k`,
        [key],
      )
    )[0];
    if (
      !row ||
      !crypto.timingSafeEqual(
        Buffer.from(row.secret_hash, "hex"),
        Buffer.from(hash(secret), "hex"),
      ) ||
      row.revoked_at
    )
      fail(401, "invalid_credential");
    const granted = await this.rows(
      `SELECT 1 FROM stopiq_credential_scopes
      WHERE key_id=$1 AND organization_id=$2 AND branch_id=$3 FOR SHARE`,
      [key, ...values(s)],
    );
    if (!granted.length || !row.capabilities.includes(capability))
      fail(403, "scope_denied");
    const checkedAt = (
      await this.rows("SELECT clock_timestamp() AS checked_at", [])
    )[0].checked_at;
    if (
      new Date(row.not_before) > new Date(checkedAt) ||
      new Date(row.expires_at) <= new Date(checkedAt)
    )
      fail(401, "invalid_credential");
    return row.principal_id;
  }
  async audit(s, principal, operation, outcome) {
    await this.c.query(
      "INSERT INTO stopiq_audit(organization_id,branch_id,principal_id,operation,outcome) VALUES($1,$2,$3,$4,$5)",
      [s.tenantId, s.branchId, principal, operation, outcome],
    );
  }
  async ensureReady(s) {
    const rows = await this.rows(
      "SELECT 1 FROM stopiq_branch_versions WHERE organization_id=$1 AND branch_id=$2 AND ready AND (SELECT capture_enabled FROM stopiq_control WHERE singleton)",
      values(s),
    );
    if (!rows.length) fail(403, "scope_not_registered");
  }
  async branch(s) {
    const r = (
      await this.rows(
        `SELECT b.name,v.revision,v.updated_at FROM branches b JOIN organizations o ON o.id=b.organization_id
      JOIN stopiq_branch_versions v ON v.organization_id=b.organization_id AND v.branch_id=b.id
      WHERE b.organization_id=$1 AND b.id=$2 AND b.is_active AND o.is_active AND v.ready
      AND (SELECT capture_enabled FROM stopiq_control WHERE singleton)`,
        values(s),
      )
    )[0];
    if (!r) fail(503, "scope_not_ready");
    const years = await this.rows(
      "SELECT id FROM academic_years WHERE organization_id=$1 AND branch_id=$2 AND is_active ORDER BY id",
      values(s),
    );
    if (years.length !== 1) fail(409, "academic_year_ambiguous");
    return {
      ...s,
      name: r.name,
      academicYearId: years[0].id,
      revision: number(r.revision),
      updatedAt: new Date(r.updated_at).toISOString(),
    };
  }
  async students(s, branch, after, limit) {
    const rows = await this.rows(
      `SELECT s.id,s.name,s.class_id,s.status,v.revision,v.updated_at,
      t.route_id,t.pickup_stop_id,t.drop_stop_id,t.academic_year_id,t.status AS transport_status
      FROM students s LEFT JOIN stopiq_student_versions v ON v.organization_id=s.organization_id AND v.branch_id=s.branch_id AND v.student_id=s.id
      LEFT JOIN stopiq_student_transport t ON t.organization_id=s.organization_id AND t.branch_id=s.branch_id AND t.student_id=s.id AND t.academic_year_id=$3
      WHERE s.organization_id=$1 AND s.branch_id=$2 AND ($4::uuid IS NULL OR s.id>$4::uuid) ORDER BY s.id LIMIT $5`,
      [...values(s), branch.academicYearId, after ?? null, limit + 1],
    );
    const students = rows.slice(0, limit).map((r) => {
      if (r.revision == null || !r.updated_at)
        fail(503, "projection_not_ready");
      return {
        ...s,
        studentId: r.id,
        displayName: r.name,
        classId: r.class_id,
        photoUrl: null,
        revision: number(r.revision),
        updatedAt: new Date(r.updated_at).toISOString(),
        active: r.status === "active",
        transport: r.route_id
          ? {
              routeId: r.route_id,
              pickupStopId: r.pickup_stop_id,
              dropStopId: r.drop_stop_id,
              academicYearId: r.academic_year_id,
              status: r.transport_status,
            }
          : null,
      };
    });
    return {
      ...s,
      revision: branch.revision,
      students,
      nextCursor: rows.length > limit ? students.at(-1).studentId : null,
    };
  }
  async requireStudent(s, studentId, active = false) {
    const row = (
      await this.rows(
        "SELECT id,parent_id,class_id,status FROM students WHERE organization_id=$1 AND branch_id=$2 AND id=$3 FOR SHARE",
        [...values(s), studentId],
      )
    )[0];
    if (!row) fail(404, "student_not_found");
    if (active && row.status !== "active") fail(409, "student_inactive");
    return row;
  }
  async guardians(s, branch, studentId) {
    await this.requireStudent(s, studentId);
    const rows = await this.rows(
      `SELECT u.id FROM students s JOIN users u ON u.id=s.parent_id AND u.organization_id=s.organization_id
      WHERE s.organization_id=$1 AND s.branch_id=$2 AND s.id=$3 AND u.is_active AND u.role='parent'`,
      [...values(s), studentId],
    );
    return {
      ...s,
      studentId,
      revision: branch.revision,
      guardians: rows.map((r) => ({
        subject: r.id,
        firebaseUid: `vn_${r.id}`,
      })),
    };
  }
  async classes(s, branch) {
    const rows = await this.rows(
      "SELECT id,grade,section FROM classes WHERE organization_id=$1 AND branch_id=$2 ORDER BY id LIMIT 2001",
      values(s),
    );
    if (rows.length > 2000) fail(409, "class_limit_exceeded");
    return {
      ...s,
      revision: branch.revision,
      classes: rows.map((r) => ({
        ...s,
        classId: r.id,
        name: `${r.grade}-${r.section}`,
      })),
    };
  }
  async assignment(s, branch, studentId, year) {
    await this.requireStudent(s, studentId);
    const r = (
      await this.rows(
        "SELECT * FROM stopiq_student_transport WHERE organization_id=$1 AND branch_id=$2 AND student_id=$3 AND academic_year_id=$4",
        [...values(s), studentId, year],
      )
    )[0];
    return {
      ...s,
      revision: branch.revision,
      assignment: r
        ? {
            studentId,
            academicYearId: year,
            routeId: r.route_id,
            pickupStopId: r.pickup_stop_id,
            dropStopId: r.drop_stop_id,
            status: r.status,
          }
        : null,
    };
  }
  async assign(s, principal, commandId, links) {
    // Lock the branch before any command/projection reads. Repeatable-read conflicts retry via 503.
    await this.rows(
      "SELECT revision FROM stopiq_branch_versions WHERE organization_id=$1 AND branch_id=$2 FOR UPDATE",
      values(s),
    );
    const digest = hash(
      canonical(
        [...links].sort((a, b) => a.studentId.localeCompare(b.studentId)),
      ),
    );
    const previous = (
      await this.rows(
        "SELECT body_hash,result FROM stopiq_transport_commands WHERE principal_id=$1 AND organization_id=$2 AND branch_id=$3 AND command_id=$4",
        [principal, ...values(s), commandId],
      )
    )[0];
    if (previous) {
      if (previous.body_hash !== digest) fail(409, "idempotency_conflict");
      return previous.result;
    }
    const branch = await this.branch(s);
    await this.rows(
      "SELECT id FROM branches WHERE organization_id=$1 AND id=$2 FOR SHARE",
      values(s),
    );
    await this.rows("SELECT id FROM organizations WHERE id=$1 FOR SHARE", [
      s.tenantId,
    ]);
    await this.rows(
      "SELECT id FROM academic_years WHERE organization_id=$1 AND branch_id=$2 AND id=$3 FOR SHARE",
      [...values(s), branch.academicYearId],
    );
    for (const link of [...links].sort((a, b) =>
      a.studentId.localeCompare(b.studentId),
    )) {
      await this.requireStudent(s, link.studentId, link.status === "active");
      if (link.academicYearId !== branch.academicYearId)
        fail(409, "academic_year_conflict");
      const refs = await this.rows(
        `SELECT stop_id FROM stopiq_route_stops WHERE organization_id=$1 AND branch_id=$2 AND academic_year_id=$3 AND route_id=$4 AND stop_id=ANY($5::text[]) AND active FOR SHARE`,
        [
          ...values(s),
          link.academicYearId,
          link.routeId,
          [link.pickupStopId, link.dropStopId],
        ],
      );
      if (
        new Set(refs.map((r) => r.stop_id)).size !==
        new Set([link.pickupStopId, link.dropStopId]).size
      )
        fail(409, "unreviewed_route_stop");
      try {
        await this.c.query(
          `INSERT INTO stopiq_student_transport(organization_id,branch_id,student_id,academic_year_id,route_id,pickup_stop_id,drop_stop_id,status)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(organization_id,branch_id,student_id,academic_year_id)
          DO UPDATE SET route_id=EXCLUDED.route_id,pickup_stop_id=EXCLUDED.pickup_stop_id,drop_stop_id=EXCLUDED.drop_stop_id,status=EXCLUDED.status,updated_at=clock_timestamp()`,
          [
            ...values(s),
            link.studentId,
            link.academicYearId,
            link.routeId,
            link.pickupStopId,
            link.dropStopId,
            link.status,
          ],
        );
      } catch (e) {
        if (e.code === "23505") fail(409, "assignment_scope_conflict");
        throw e;
      }
    }
    const revision = number(
      (
        await this.rows(
          "SELECT revision FROM stopiq_branch_versions WHERE organization_id=$1 AND branch_id=$2",
          values(s),
        )
      )[0].revision,
    );
    const result = { ...s, commandId, revision };
    await this.c.query(
      "INSERT INTO stopiq_transport_commands(principal_id,organization_id,branch_id,command_id,body_hash,result) VALUES($1,$2,$3,$4,$5,$6)",
      [principal, ...values(s), commandId, digest, result],
    );
    return result;
  }
  async staff(s, after, limit) {
    const enabled = (
      await this.rows(
        "SELECT access_enabled FROM stopiq_access_control WHERE singleton",
        [],
      )
    )[0]?.access_enabled;
    const rows = await this.rows(
      enabled
        ? `SELECT d.subject AS id,d.subject AS user_id,d.name,d.phone FROM stopiq_driver_registrations d
       JOIN stopiq_transport_memberships m ON m.organization_id=d.organization_id AND m.branch_id=d.branch_id AND m.subject=d.subject
       LEFT JOIN users u ON u.id=d.subject
       WHERE d.organization_id=$1 AND d.branch_id=$2 AND d.active AND m.active AND m.role='driver'
       AND (u.id IS NULL OR (u.is_active AND u.organization_id=$1 AND u.branch_id=$2 AND u.role=m.erp_role_at_grant AND u.phone=d.phone))
       AND ($3::uuid IS NULL OR d.subject>$3) ORDER BY d.subject LIMIT $4`
        : `SELECT st.id,u.id AS user_id,u.name,u.phone FROM staff st JOIN users u ON u.id=st.user_id AND u.organization_id=st.organization_id AND u.branch_id=st.branch_id
      JOIN stopiq_transport_memberships m ON m.subject=u.id AND m.organization_id=st.organization_id AND m.branch_id=st.branch_id
      WHERE st.organization_id=$1 AND st.branch_id=$2 AND u.is_active AND m.active AND m.role='driver' AND m.erp_role_at_grant=u.role
      AND ($3::uuid IS NULL OR st.id>$3) ORDER BY st.id LIMIT $4`,
      [...values(s), after ?? null, limit + 1],
    );
    return {
      ...s,
      items: rows.slice(0, limit).map((r) => ({
        staffId: r.id,
        uid: `vn_${r.user_id}`,
        displayName: r.name,
        phone: r.phone ?? "",
      })),
      nextCursor: rows.length > limit ? rows[limit - 1].id : null,
    };
  }
  async accessReady() {
    if (
      !(
        await this.rows(
          "SELECT 1 FROM stopiq_access_control WHERE singleton AND access_enabled",
          [],
        )
      ).length
    )
      fail(403, "access_disabled");
  }
  async branchAdmin(s, auth) {
    await this.session(s, auth, false);
    const rows = await this.rows(
      `SELECT u.id FROM users u JOIN branches b ON b.id=u.branch_id AND b.organization_id=u.organization_id
      JOIN organizations o ON o.id=u.organization_id WHERE u.id=$3 AND u.organization_id=$1 AND u.branch_id=$2
      AND u.is_active AND b.is_active AND o.is_active AND u.role IN ('administrator','principal') FOR SHARE OF u,b,o`,
      [...values(s), auth.userId],
    );
    if (!rows.length) fail(403, "branch_admin_required");
    // Serialize session logout against an authorized mutation too.
    const session = await this.rows(
      "SELECT revoked_at FROM auth_sessions WHERE id=$1 AND user_id=$2 FOR SHARE",
      [auth.sessionId, auth.userId],
    );
    if (!session.length || session[0].revoked_at) fail(403, "session_revoked");
  }
  async accessList(s, after, limit) {
    const rows = await this.rows(
      `SELECT m.subject,m.role,m.active,m.granted_at,m.revoked_at,
      coalesce(d.name,u.name) AS name,CASE WHEN m.role='driver' THEN coalesce(d.phone,u.phone) ELSE NULL END AS phone
      FROM stopiq_transport_memberships m LEFT JOIN users u ON u.id=m.subject AND u.organization_id=m.organization_id
      LEFT JOIN stopiq_driver_registrations d ON d.subject=m.subject AND d.organization_id=m.organization_id AND d.branch_id=m.branch_id
      WHERE m.organization_id=$1 AND m.branch_id=$2 AND ($3::uuid IS NULL OR m.subject>$3) ORDER BY m.subject LIMIT $4`,
      [...values(s), after ?? null, limit + 1],
    );
    return {
      ...s,
      items: rows.slice(0, limit),
      nextCursor: rows.length > limit ? rows[limit - 1].subject : null,
    };
  }
  async accessGrant(s, actor, subject, role, active) {
    if (!["driver", "transport_admin"].includes(role))
      fail(422, "invalid_role");
    const target = (
      await this.rows(
        `SELECT role,name,phone FROM users WHERE id=$3 AND organization_id=$1 AND branch_id=$2 AND is_active FOR SHARE`,
        [...values(s), subject],
      )
    )[0];
    const driver = (
      await this.rows(
        `SELECT subject FROM stopiq_driver_registrations WHERE subject=$3 AND organization_id=$1 AND branch_id=$2 FOR UPDATE`,
        [...values(s), subject],
      )
    )[0];
    if (
      driver &&
      !target &&
      (await this.rows("SELECT 1 FROM users WHERE id=$1", [subject])).length
    )
      fail(403, "erp_user_ineligible");
    if (
      (!target && !driver) ||
      (driver && role !== "driver") ||
      (target &&
        ["parent", "platform_admin", "super_admin"].includes(target.role))
    )
      fail(403, "invalid_target");
    if (target && role === "driver" && active && !driver) {
      if (!/^\+[1-9][0-9]{7,14}$/.test(target.phone ?? ""))
        fail(422, "driver_phone_required");
      await this.c.query(
        "INSERT INTO stopiq_driver_registrations(subject,organization_id,branch_id,name,phone,registered_by) VALUES($3,$1,$2,$4,$5,$6)",
        [...values(s), subject, target.name, target.phone, actor],
      );
    }
    if (driver)
      await this.c.query(
        "UPDATE stopiq_driver_registrations SET active=$4 WHERE organization_id=$1 AND branch_id=$2 AND subject=$3",
        [...values(s), subject, active],
      );
    await this.c.query(
      `INSERT INTO stopiq_transport_memberships(organization_id,branch_id,subject,role,erp_role_at_grant,active,granted_by,revoked_at)
      VALUES($1,$2,$3,$4,$5,$6,$7,CASE WHEN $6 THEN NULL ELSE clock_timestamp() END)
      ON CONFLICT(organization_id,branch_id,subject) DO UPDATE SET role=EXCLUDED.role,erp_role_at_grant=EXCLUDED.erp_role_at_grant,
      active=EXCLUDED.active,granted_by=EXCLUDED.granted_by,granted_at=clock_timestamp(),revoked_at=EXCLUDED.revoked_at`,
      [
        ...values(s),
        subject,
        role,
        target?.role ?? "transport_driver",
        active,
        actor,
      ],
    );
    return this.refreshIdentity(s, subject);
  }
  async registerDriver(s, actor, name, phone) {
    const r = (
      await this.rows(
        `INSERT INTO stopiq_driver_registrations(organization_id,branch_id,name,phone,registered_by)
      VALUES($1,$2,$3,$4,$5) ON CONFLICT(organization_id,branch_id,phone) DO UPDATE SET name=EXCLUDED.name,active=true,registered_by=EXCLUDED.registered_by RETURNING subject`,
        [...values(s), name, phone, actor],
      )
    )[0];
    return this.accessGrant(s, actor, r.subject, "driver", true);
  }
  async phoneIdentity(s, phone) {
    const r = await this.rows(
      `SELECT subject FROM stopiq_driver_registrations WHERE organization_id=$1 AND branch_id=$2 AND phone=$3 AND active FOR SHARE`,
      [...values(s), phone],
    );
    if (r.length !== 1) fail(403, "driver_not_registered");
    const identity = await this.refreshIdentity(s, r[0].subject);
    if (!identity.active || identity.role !== "driver")
      fail(403, "identity_revoked");
    return identity;
  }
  async identity(s, subject) {
    const state = (
      await this.rows("SELECT stopiq_read_identity($1,$2,$3) AS state", [
        ...values(s),
        subject,
      ])
    )[0].state;
    if (!state) fail(404, "identity_not_found");
    if (state.stale === true) fail(503, "identity_refresh_required");
    if (state.guardianLinks.length > 20) fail(422, "guardian_limit_exceeded");
    return state;
  }
  async refreshIdentity(s, subject) {
    const state = (
      await this.rows("SELECT stopiq_refresh_identity($1,$2,$3) AS state", [
        ...values(s),
        subject,
      ])
    )[0].state;
    if (!state) fail(404, "identity_not_found");
    if (state.guardianLinks.length > 20) fail(422, "guardian_limit_exceeded");
    return state;
  }
  async selectIdentity(s, subject) {
    const state = await this.refreshIdentity(s, subject); // locks the subject counter
    const [counter] = await this.rows(
      "SELECT revision FROM stopiq_identity_counters WHERE subject=$1 FOR UPDATE",
      [subject],
    );
    if (Number(counter.revision) > state.revision) {
      const [next] = await this.rows(
        "UPDATE stopiq_identity_counters SET revision=revision+1 WHERE subject=$1 RETURNING revision",
        [subject],
      );
      state.revision = Number(next.revision);
      await this.rows(
        `UPDATE stopiq_identity_versions SET revision=$4,state=$5::jsonb,updated_at=clock_timestamp()
        WHERE organization_id=$1 AND branch_id=$2 AND subject=$3`,
        [...values(s), subject, state.revision, JSON.stringify(state)],
      );
    }
    // Selection is an issuance revision, not a grant mutation. Capability changes
    // still use refreshIdentity's transactional outbox; no revocation is suppressed.
    return state;
  }
  async session(s, auth, membershipRequired = true) {
    // Follow the refresh chain, including revoked/expired ancestors; reject cycles and missing successors.
    const rows = await this.rows(
      `WITH RECURSIVE chain AS (
      SELECT a.*,ARRAY[a.id] AS visited,1 AS depth FROM auth_sessions a JOIN users u ON u.id=a.user_id
      WHERE a.id=$3 AND a.user_id=$4 AND u.organization_id=$1 AND (NOT $5::boolean OR EXISTS(SELECT 1 FROM stopiq_transport_memberships WHERE organization_id=$1 AND branch_id=$2 AND subject=u.id))
      UNION ALL SELECT a.*,chain.visited||a.id,chain.depth+1 FROM auth_sessions a JOIN chain ON a.id=chain.superseded_by
      WHERE a.user_id=$4 AND chain.depth<100 AND NOT a.id=ANY(chain.visited))
      SELECT id,revoked_at,expires_at,rotated_at,superseded_by,depth FROM chain ORDER BY depth`,
      [s.tenantId, s.branchId, auth.sessionId, auth.userId, membershipRequired],
    );
    if (
      !rows.length ||
      rows.some(
        (r) => r.revoked_at || new Date(r.expires_at).getTime() <= Date.now(),
      ) ||
      rows.at(-1).superseded_by ||
      rows.at(-1).rotated_at
    )
      fail(403, "session_revoked");
  }
}
module.exports = { PgStopiqStore, Tx };
