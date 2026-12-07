// OWNER-RUN ONLY: this never reads .env or DATABASE_URL and rejects any non-loopback target.
const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const {
  S,
  OTHER,
  uid,
  parent,
  year,
  classId,
  sessionId,
  keys,
} = require("./fixtures.cjs");
const { PgStopiqStore } = require("../../server/neon-api/src/stopiq/store");
const { hash } = require("../../server/neon-api/src/stopiq/core");
const { mountStopiq } = require("../../server/neon-api/src/stopiq/routes");
function localDatabaseUrl(env = process.env) {
  if (env.DATABASE_URL || env.DATABASE_URL_DIRECT)
    throw Error("Unset ambient DATABASE_URL and DATABASE_URL_DIRECT");
  const url = new URL(env.STOPIQ_LOCAL_DATABASE_URL);
  if (
    !["postgres:", "postgresql:"].includes(url.protocol) ||
    url.hostname !== "127.0.0.1" ||
    url.pathname !== "/stopiq_b2_test" ||
    url.search ||
    url.hash ||
    env.STOPIQ_CONFIRM_LOCAL_SYNTHETIC !== "yes"
  )
    throw Error("Requires explicitly confirmed loopback stopiq_b2_test");
  return url.href;
}
module.exports = { localDatabaseUrl };
test("local database guard refuses remote URLs, ambient database settings, and arbitrary database names", () => {
  const base = {
    STOPIQ_CONFIRM_LOCAL_SYNTHETIC: "yes",
    STOPIQ_LOCAL_DATABASE_URL:
      "postgresql://synthetic:synthetic@127.0.0.1:5432/stopiq_b2_test",
  };
  assert.match(localDatabaseUrl(base), /127.0.0.1/);
  for (const env of [
    { ...base, DATABASE_URL: "present" },
    {
      ...base,
      STOPIQ_LOCAL_DATABASE_URL:
        "postgresql://db.example.invalid/stopiq_b2_test",
    },
    { ...base, STOPIQ_LOCAL_DATABASE_URL: "postgresql://127.0.0.1/postgres" },
    { ...base, STOPIQ_CONFIRM_LOCAL_SYNTHETIC: "" },
  ])
    assert.throws(() => localDatabaseUrl(env));
});
test(
  "local PostgreSQL migrations, captures, API, transaction rollback and rollback SQL",
  { skip: !process.env.STOPIQ_LOCAL_DATABASE_URL },
  async (t) => {
    const { Pool } = require("pg");
    const pool = new Pool({
      connectionString: localDatabaseUrl(),
      ssl: false,
      connectionTimeoutMillis: 2000,
      max: 4,
    });
    let c;
    t.after(async () => {
      c?.release();
      await pool.end();
    });
    c = await pool.connect();
    const tables = await c.query(
      "SELECT tablename FROM pg_tables WHERE schemaname='public'",
    );
    assert.equal(
      tables.rows.length,
      0,
      "Use a NEW EMPTY local stopiq_b2_test database",
    );
    const dir = path.resolve(__dirname, "../../server/neon-api/migrations");
    for (const name of fs
      .readdirSync(dir)
      .filter((n) => /^\d.*\.sql$/.test(n))
      .sort()) {
      await c.query("BEGIN");
      try {
        await c.query(fs.readFileSync(path.join(dir, name), "utf8"));
        await c.query("COMMIT");
      } catch (e) {
        await c.query("ROLLBACK");
        throw e;
      }
    }
    const initialRoles = await c.query(
      "SELECT column_name,data_type FROM information_schema.columns WHERE table_name='users' ORDER BY ordinal_position",
    );
    const principal = uid(20),
      driver = uid(11),
      secret = crypto.randomBytes(32).toString("base64url"),
      signing = keys();
    await c.query("INSERT INTO organizations(id,name) VALUES($1,$2),($3,$4)", [
      S.tenantId,
      "Synthetic organization",
      OTHER.tenantId,
      "Synthetic other organization",
    ]);
    await c.query(
      "INSERT INTO branches(id,organization_id,name) VALUES($1,$2,$3),($4,$5,$6)",
      [
        S.branchId,
        S.tenantId,
        "Synthetic branch",
        OTHER.branchId,
        OTHER.tenantId,
        "Synthetic other branch",
      ],
    );
    for (const [who, role] of [
      [principal, "principal"],
      [parent, "parent"],
      [driver, "maintenance"],
    ])
      await c.query(
        "INSERT INTO users(id,organization_id,branch_id,name,email,role) VALUES($1,$2,$3,$4,$5,$6)",
        [
          who,
          S.tenantId,
          S.branchId,
          "Synthetic user",
          `${who}@example.invalid`,
          role,
        ],
      );
    await c.query(
      "INSERT INTO academic_years(id,organization_id,branch_id,name,start_date,end_date,is_active) VALUES($1,$2,$3,$4,$5,$6,true)",
      [
        year,
        S.tenantId,
        S.branchId,
        "Synthetic year",
        "2026-04-01",
        "2027-03-31",
      ],
    );
    await c.query(
      "INSERT INTO classes(id,organization_id,branch_id,academic_year_id,grade,section) VALUES($1,$2,$3,$4,4,$5)",
      [classId, S.tenantId, S.branchId, year, "A"],
    );
    for (const student of [uid(100), uid(101)])
      await c.query(
        "INSERT INTO students(id,organization_id,branch_id,class_id,parent_id,name) VALUES($1,$2,$3,$4,$5,$6)",
        [student, S.tenantId, S.branchId, classId, parent, "Synthetic child"],
      );
    await c.query(
      "INSERT INTO staff(id,organization_id,branch_id,user_id,designation) VALUES($1,$2,$3,$4,$5)",
      [uid(10), S.tenantId, S.branchId, driver, "Synthetic driver"],
    );
    await c.query(
      "INSERT INTO auth_sessions(id,user_id,refresh_token_hash,expires_at) VALUES($1,$2,$3,now()+interval '1 day')",
      [sessionId, parent, hash(crypto.randomBytes(32))],
    );
    assert.equal(
      (await c.query("SELECT count(*) FROM stopiq_outbox")).rows[0].count,
      "0",
      "default OFF captures nothing",
    );
    await c.query("SELECT stopiq_enroll_branch($1,$2)", [
      S.tenantId,
      S.branchId,
    ]);
    for (const [who, role, erpRole] of [
      [parent, "parent", "parent"],
      [driver, "driver", "maintenance"],
    ])
      await c.query(
        "INSERT INTO stopiq_transport_memberships(organization_id,branch_id,subject,role,erp_role_at_grant,granted_by) VALUES($1,$2,$3,$4,$5,$6)",
        [S.tenantId, S.branchId, who, role, erpRole, principal],
      );
    for (const stop of ["stop-1", "stop-2"])
      await c.query(
        "INSERT INTO stopiq_route_stops(organization_id,branch_id,academic_year_id,route_id,stop_id,revision,reviewed_by) VALUES($1,$2,$3,$4,$5,1,$6)",
        [S.tenantId, S.branchId, year, "route-1", stop, principal],
      );
    await c.query(
      "INSERT INTO stopiq_service_credentials(key_id,principal_id,secret_hash,capabilities,not_before,expires_at,created_by) VALUES($1,$2,$3,$4,now(),now()+interval '1 hour',$5)",
      [
        "synthetic",
        principal,
        hash(secret),
        [
          "transport.read",
          "transport.assignment.write",
          "transport.identity.read",
        ],
        principal,
      ],
    );
    await c.query("INSERT INTO stopiq_credential_scopes VALUES($1,$2,$3)", [
      "synthetic",
      S.tenantId,
      S.branchId,
    ]);
    await c.query("SELECT stopiq_enable_capture()");
    const store = new PgStopiqStore(async (fn) => {
      const client = await pool.connect();
      try {
        return await fn(client);
      } finally {
        client.release();
      }
    });
    const counts = async () => {
      const result = {};
      for (const name of [
        "stopiq_student_transport",
        "stopiq_outbox",
        "stopiq_transport_commands",
      ])
        result[name] = Number(
          (await c.query(`SELECT count(*) AS n FROM ${name}`)).rows[0].n,
        );
      return result;
    };
    const link = {
      studentId: uid(100),
      routeId: "route-1",
      pickupStopId: "stop-1",
      dropStopId: "stop-2",
      academicYearId: year,
      status: "active",
    };
    await t.test(
      "actual SQL authorization enforces scopes, rotation and revocation",
      async () => {
        assert.equal(
          await store.authorize("synthetic", secret, S, "transport.read"),
          principal,
        );
        await assert.rejects(
          store.authorize("synthetic", secret, OTHER, "transport.read"),
          (e) => e.status === 403,
        );
        await c.query(
          "UPDATE stopiq_service_credentials SET revoked_at=now() WHERE key_id=$1",
          ["synthetic"],
        );
        await assert.rejects(
          store.authorize("synthetic", secret, S, "transport.read"),
          (e) => e.status === 401,
        );
        await c.query(
          "UPDATE stopiq_service_credentials SET revoked_at=NULL WHERE key_id=$1",
          ["synthetic"],
        );
      },
    );
    await t.test(
      "B2.1 revoked-between-auth-and-transaction race and audit failure cannot commit",
      async () => {
        const before = await counts();
        await store.authorize(
          "synthetic",
          secret,
          S,
          "transport.assignment.write",
        );
        await c.query(
          "UPDATE stopiq_service_credentials SET revoked_at=now() WHERE key_id=$1",
          ["synthetic"],
        );
        await assert.rejects(
          store.transaction(async (tx) => {
            await tx.authorizeCredential(
              "synthetic",
              secret,
              S,
              "transport.assignment.write",
            );
            await tx.assign(S, principal, "revocation-race", [link]);
            await tx.audit(S, principal, "assign", "ok");
          }),
          (e) => e.status === 401,
        );
        assert.deepEqual(await counts(), before);
        await c.query(
          "UPDATE stopiq_service_credentials SET revoked_at=NULL WHERE key_id=$1",
          ["synthetic"],
        );
        const audits = (await c.query("SELECT count(*) AS n FROM stopiq_audit"))
          .rows[0].n;
        await assert.rejects(
          store.transaction(async (tx) => {
            await tx.authorizeCredential(
              "synthetic",
              secret,
              S,
              "transport.assignment.write",
            );
            await tx.assign(S, principal, "audit-rollback", [link]);
            await tx.audit(S, principal, "assign", null); // Force the audit NOT NULL constraint to fail.
          }),
        );
        assert.deepEqual(await counts(), before);
        assert.equal(
          (await c.query("SELECT count(*) AS n FROM stopiq_audit")).rows[0].n,
          audits,
        );
      },
    );
    await t.test(
      "B2.1 concurrent revoker cannot pass a locked assignment credential; successful audit commits",
      async () => {
        const locker = await pool.connect(),
          revoker = await pool.connect();
        try {
          await locker.query("BEGIN ISOLATION LEVEL REPEATABLE READ");
          const tx = new (require("../../server/neon-api/src/stopiq/store").Tx)(
            locker,
          );
          await tx.authorizeCredential(
            "synthetic",
            secret,
            S,
            "transport.assignment.write",
          );
          await revoker.query("SET lock_timeout='100ms'");
          await assert.rejects(
            revoker.query(
              "UPDATE stopiq_service_credentials SET revoked_at=now() WHERE key_id=$1",
              ["synthetic"],
            ),
            (e) => e.code === "55P03",
          );
          await assert.rejects(
            revoker.query(
              "DELETE FROM stopiq_credential_scopes WHERE key_id=$1 AND organization_id=$2 AND branch_id=$3",
              ["synthetic", S.tenantId, S.branchId],
            ),
            (e) => e.code === "55P03",
          );
          await tx.assign(S, principal, "locked-write", [link]);
          await tx.audit(S, principal, "assign", "ok");
          await locker.query("COMMIT");
          await revoker.query(
            "UPDATE stopiq_service_credentials SET revoked_at=now() WHERE key_id=$1",
            ["synthetic"],
          );
          assert.equal(
            (
              await c.query(
                "SELECT count(*) AS n FROM stopiq_audit WHERE operation='assign' AND outcome='ok'",
              )
            ).rows[0].n,
            "1",
          );
          await c.query(
            "UPDATE stopiq_service_credentials SET revoked_at=NULL WHERE key_id=$1",
            ["synthetic"],
          );
        } finally {
          await locker.query("ROLLBACK");
          locker.release();
          revoker.release();
        }
      },
    );
    await t.test(
      "B2.1 GET identity leaves domain state unchanged; stale read requires POST/background refresh",
      async () => {
        const snapshot = async () => {
          const records = {};
          for (const table of [
            "stopiq_identity_counters",
            "stopiq_identity_versions",
            "stopiq_outbox",
          ])
            records[table] = (
              await c.query(
                `SELECT to_jsonb(t) AS row FROM ${table} t ORDER BY to_jsonb(t)::text`,
              )
            ).rows;
          return records;
        };
        const before = await snapshot();
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, parent))).active,
          true,
        );
        assert.deepEqual(await snapshot(), before);
        await c.query(
          "UPDATE stopiq_identity_versions SET fingerprint='' WHERE organization_id=$1 AND branch_id=$2 AND subject=$3",
          [S.tenantId, S.branchId, parent],
        );
        const stale = await snapshot();
        await assert.rejects(
          store.transaction((tx) => tx.identity(S, parent)),
          (e) => e.code === "identity_refresh_required",
        );
        assert.deepEqual(await snapshot(), stale);
        assert.equal(
          (await store.transaction((tx) => tx.refreshIdentity(S, parent)))
            .active,
          true,
        );
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, parent))).active,
          true,
        );
      },
    );
    await t.test(
      "idempotency and failed multi-link write roll back link, revision, command and outbox together",
      async () => {
        const first = await store.transaction((tx) =>
          tx.assign(S, principal, "one", [link]),
        );
        const after = await counts();
        assert.deepEqual(
          await store.transaction((tx) =>
            tx.assign(S, principal, "one", [link]),
          ),
          first,
        );
        assert.deepEqual(await counts(), after);
        await assert.rejects(
          store.transaction((tx) =>
            tx.assign(S, principal, "one", [{ ...link, status: "inactive" }]),
          ),
          (e) => e.status === 409,
        );
        await assert.rejects(
          store.transaction((tx) =>
            tx.assign(S, principal, "fail", [
              { ...link, status: "inactive" },
              { ...link, studentId: uid(101), routeId: "unreviewed" },
            ]),
          ),
        );
        assert.deepEqual(await counts(), after);
        assert.equal(
          (
            await store.transaction((tx) =>
              tx.assignment(S, { revision: first.revision }, uid(100), year),
            )
          ).assignment.status,
          "active",
        );
      },
    );
    await t.test(
      "master-data update captures atomically and a rolled-back ERP edit captures nothing",
      async () => {
        const before = await counts();
        await c.query("BEGIN");
        await c.query(
          "UPDATE students SET name=$1 WHERE organization_id=$2 AND id=$3",
          ["Synthetic changed", S.tenantId, uid(100)],
        );
        await c.query("ROLLBACK");
        assert.deepEqual(await counts(), before);
        const old = await store.transaction((tx) => tx.branch(S));
        await c.query(
          "UPDATE students SET name=$1 WHERE organization_id=$2 AND id=$3",
          ["Synthetic changed", S.tenantId, uid(100)],
        );
        const next = await store.transaction((tx) => tx.branch(S));
        assert.ok(next.revision > old.revision);
      },
    );
    await t.test(
      "HTTP gateway contracts against PostgreSQL-backed B2 API",
      async () => {
        const app = require("express")();
        mountStopiq(app, {
          env: { STOPIQ_ENABLED: "true" },
          store,
          sign: signing.sign,
        });
        const server = app.listen(0, "127.0.0.1");
        await new Promise((r) => server.once("listening", r));
        try {
          const root =
            process.env.STOPIQ_REPO ??
            path.resolve(__dirname, "../../../StopIq");
          const { HttpErpGateway } = require(
            path.join(root, "functions/lib/erp/http"),
          );
          const { verifyErpContract } = require(
            path.join(root, "functions/lib/erp/contract"),
          );
          const g = new HttpErpGateway({
            baseUrl: `http://127.0.0.1:${server.address().port}`,
            credentialId: "synthetic",
            serviceCredential: secret,
            scopes: [S],
          });
          assert.equal((await verifyErpContract(g, S)).students.length, 2);
        } finally {
          await new Promise((r) => server.close(r));
        }
      },
    );
    await t.test(
      "session revocation, role changes, and deactivation advance revisions without altering ERP roles",
      async () => {
        const old = await store.transaction((tx) => tx.identity(S, parent));
        await c.query(
          "UPDATE auth_sessions SET revoked_at=now(),revoked_reason=$1 WHERE id=$2",
          ["synthetic logout", sessionId],
        );
        const next = await store.transaction((tx) => tx.identity(S, parent));
        assert.ok(next.revision > old.revision);
        await assert.rejects(
          store.transaction((tx) =>
            tx.session(S, { userId: parent, sessionId }),
          ),
          (e) => e.status === 403,
        );
        await c.query("UPDATE users SET role=$1 WHERE id=$2", [
          "teacher",
          driver,
        ]);
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, driver))).active,
          false,
        );
        await c.query("UPDATE users SET is_active=false WHERE id=$1", [parent]);
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, parent))).active,
          false,
        );
        assert.equal(
          (await c.query("SELECT role FROM users WHERE id=$1", [parent]))
            .rows[0].role,
          "parent",
        );
      },
    );
    await t.test(
      "inactive branch still serves tombstones and outbox events are immutable",
      async () => {
        await c.query("UPDATE branches SET is_active=false WHERE id=$1", [
          S.branchId,
        ]);
        await store.transaction((tx) => tx.ensureReady(S));
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, parent))).active,
          false,
        );
        await assert.rejects(
          c.query(
            "UPDATE stopiq_outbox SET revision=revision+1 WHERE event_id=(SELECT event_id FROM stopiq_outbox LIMIT 1)",
          ),
        );
      },
    );
    await t.test(
      "rollback removes only B2 objects and retains ERP data/columns",
      async () => {
        await c.query("BEGIN");
        try {
          await c.query(fs.readFileSync(path.join(dir,"rollback/024_stopiq_revocation_nudge.sql"),"utf8"));
          await c.query(fs.readFileSync(path.join(dir,"rollback/023_stopiq_access.sql"),"utf8"));
          await c.query(
            fs.readFileSync(
              path.join(dir, "rollback/022_stopiq_read_identity.sql"),
              "utf8",
            ),
          );
          await c.query(
            fs.readFileSync(
              path.join(dir, "rollback/021_stopiq_capture.sql"),
              "utf8",
            ),
          );
          await c.query(
            fs.readFileSync(
              path.join(dir, "rollback/020_stopiq_transport.sql"),
              "utf8",
            ),
          );
          await c.query("COMMIT");
        } catch (e) {
          await c.query("ROLLBACK");
          throw e;
        }
        assert.equal(
          (await c.query("SELECT count(*) FROM students")).rows[0].count,
          "2",
        );
        assert.deepEqual(
          (
            await c.query(
              "SELECT column_name,data_type FROM information_schema.columns WHERE table_name='users' ORDER BY ordinal_position",
            )
          ).rows,
          initialRoles.rows,
        );
        assert.equal(
          (
            await c.query(
              "SELECT tablename FROM pg_tables WHERE schemaname='public' AND tablename LIKE 'stopiq_%'",
            )
          ).rows.length,
          0,
        );
      },
    );
  },
);
