// Local synthetic rehearsal helper. No .env loader; no production/Neon destination accepted.
const crypto = require("node:crypto");
const { Pool } = require("pg");
const {
  scope,
  uuid,
  id,
  hash,
  exact,
} = require("../../server/neon-api/src/stopiq/core");
function connection(env) {
  if (env.DATABASE_URL || env.DATABASE_URL_DIRECT)
    throw Error("Unset ambient database URLs");
  const u = new URL(env.STOPIQ_LOCAL_DATABASE_URL);
  if (
    u.protocol !== "postgresql:" ||
    u.hostname !== "127.0.0.1" ||
    u.pathname !== "/stopiq_b2_test" ||
    u.search ||
    u.hash ||
    env.STOPIQ_CONFIRM_LOCAL_SYNTHETIC !== "yes"
  )
    throw Error("Requires explicitly confirmed loopback stopiq_b2_test");
  return u.href;
}
async function run(client, action, input, env = process.env) {
  const s = scope(input.tenantId, input.branchId);
  const values = [s.tenantId, s.branchId];
  if (!uuid(input.actor)) throw Error("actor UUID required");
  // Even a local operator fixture must identify an active branch administrator/principal.
  const actor = (
    await client.query(
      "SELECT 1 FROM users WHERE id=$1 AND organization_id=$2 AND branch_id=$3 AND is_active AND role IN ('administrator','principal')",
      [input.actor, ...values],
    )
  ).rows[0];
  if (!actor) throw Error("Scoped transport grantor required");
  if (action === "enroll")
    await client.query("SELECT stopiq_enroll_branch($1,$2)", values);
  else if (action === "grant") {
    if (
      !uuid(input.subject) ||
      !["transport_admin", "driver", "parent"].includes(input.role)
    )
      throw Error("Invalid capability");
    const user = (
      await client.query(
        "SELECT role FROM users WHERE id=$1 AND organization_id=$2",
        [input.subject, s.tenantId],
      )
    ).rows[0];
    if (!user) throw Error("Scoped user missing");
    await client.query(
      `INSERT INTO stopiq_transport_memberships(organization_id,branch_id,subject,role,erp_role_at_grant,granted_by) VALUES($1,$2,$3,$4,$5,$6)
    ON CONFLICT(organization_id,branch_id,subject) DO UPDATE SET role=EXCLUDED.role,erp_role_at_grant=EXCLUDED.erp_role_at_grant,active=true,granted_by=EXCLUDED.granted_by,granted_at=now(),revoked_at=NULL`,
      [...values, input.subject, input.role, user.role, input.actor],
    );
  } else if (action === "revoke") {
    if (!uuid(input.subject)) throw Error("subject UUID required");
    await client.query(
      "UPDATE stopiq_transport_memberships SET active=false,revoked_at=now() WHERE organization_id=$1 AND branch_id=$2 AND subject=$3",
      [...values, input.subject],
    );
  } else if (action === "credential-create" || action === "credential-rotate") {
    const secret = env.STOPIQ_NEW_SERVICE_SECRET;
    if (
      typeof secret !== "string" ||
      !/^[A-Za-z0-9_-]{43,256}$/.test(secret) ||
      !id(input.keyId) ||
      input.keyId.length > 64 ||
      !Array.isArray(input.capabilities) ||
      !input.capabilities.length ||
      input.capabilities.some(
        (c) =>
          ![
            "transport.read",
            "transport.assignment.write",
            "transport.identity.read",
          ].includes(c),
      )
    )
      throw Error(
        "Use a random 32-byte base64url environment secret and explicit capabilities",
      );
    let principal = crypto.randomUUID();
    if (action === "credential-rotate") {
      const old = (
        await client.query(
          `SELECT k.principal_id,k.capabilities FROM stopiq_service_credentials k JOIN stopiq_credential_scopes s ON s.key_id=k.key_id
    WHERE k.key_id=$1 AND s.organization_id=$2 AND s.branch_id=$3 AND k.revoked_at IS NULL AND k.expires_at>now() FOR UPDATE OF k`,
          [input.oldKeyId, ...values],
        )
      ).rows[0];
      if (!old || input.capabilities.some((c) => !old.capabilities.includes(c)))
        throw Error("Rotation cannot broaden capabilities");
      principal = old.principal_id;
      await client.query(
        "UPDATE stopiq_service_credentials SET expires_at=least(expires_at,now()+interval '24 hours') WHERE key_id=$1",
        [input.oldKeyId],
      );
    }
    await client.query(
      "INSERT INTO stopiq_service_credentials(key_id,principal_id,secret_hash,capabilities,not_before,expires_at,created_by) VALUES($1,$2,$3,$4,now(),now()+interval '30 days',$5)",
      [input.keyId, principal, hash(secret), input.capabilities, input.actor],
    );
    await client.query(
      "INSERT INTO stopiq_credential_scopes VALUES($1,$2,$3)",
      [input.keyId, ...values],
    );
  } else if (action === "credential-revoke") {
    await client.query(
      "UPDATE stopiq_service_credentials k SET revoked_at=now() WHERE key_id=$1 AND EXISTS(SELECT 1 FROM stopiq_credential_scopes s WHERE s.key_id=k.key_id AND s.organization_id=$2 AND s.branch_id=$3)",
      [input.keyId, ...values],
    );
  } else if (action === "catalog-import") {
    if (
      !uuid(input.academicYearId) ||
      !Number.isSafeInteger(input.revision) ||
      input.revision < 1 ||
      !Array.isArray(input.stops) ||
      input.stops.length < 1 ||
      input.stops.length > 1000
    )
      throw Error("Invalid reviewed catalog");
    if (
      !(
        await client.query(
          "SELECT 1 FROM academic_years WHERE organization_id=$1 AND branch_id=$2 AND id=$3",
          [...values, input.academicYearId],
        )
      ).rows.length
    )
      throw Error("Scoped year missing");
    for (const stop of input.stops) {
      exact(stop, ["routeId", "stopId"]);
      if (!id(stop.routeId) || !id(stop.stopId))
        throw Error("Invalid reference");
      await client.query(
        `INSERT INTO stopiq_route_stops(organization_id,branch_id,academic_year_id,route_id,stop_id,revision,reviewed_by) VALUES($1,$2,$3,$4,$5,$6,$7)
     ON CONFLICT(organization_id,branch_id,academic_year_id,route_id,stop_id) DO UPDATE SET revision=EXCLUDED.revision,active=true,reviewed_by=EXCLUDED.reviewed_by,reviewed_at=now()
     WHERE stopiq_route_stops.revision<EXCLUDED.revision`,
        [
          ...values,
          input.academicYearId,
          stop.routeId,
          stop.stopId,
          input.revision,
          input.actor,
        ],
      );
    }
  } else throw Error("Unknown action");
  await client.query(
    "INSERT INTO stopiq_audit(organization_id,branch_id,principal_id,operation,outcome) VALUES($1,$2,$3,$4,$5)",
    [...values, input.actor, action, "ok"],
  );
}
async function main() {
  const pool = new Pool({
    connectionString: connection(process.env),
    ssl: false,
    connectionTimeoutMillis: 2000,
  });
  try {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await run(
        client,
        process.argv[2],
        JSON.parse(process.env.STOPIQ_OPERATOR_INPUT ?? "{}"),
      );
      await client.query("COMMIT");
      console.log("Synthetic local operation committed (no secrets printed).");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}
if (require.main === module)
  main().catch(() => {
    console.error(
      "Local StopIQ operation failed; transaction rolled back. Check configuration and local audit.",
    );
    process.exitCode = 1;
  });
module.exports = { run, connection };
