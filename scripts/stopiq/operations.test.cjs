const test = require("node:test"),
  assert = require("node:assert/strict"),
  crypto = require("node:crypto"),
  fs = require("node:fs"),
  path = require("node:path");
const { run, connection } = require("./operator.cjs");
const { S, OTHER, uid } = require("./fixtures.cjs");
const { hash } = require("../../server/neon-api/src/stopiq/core");
const { Tx } = require("../../server/neon-api/src/stopiq/store");
test("operator creates only scoped hash credentials; rotation keeps principal and narrows scopes with bounded overlap", async () => {
  const calls = [];
  const old = {
    principal_id: uid(20),
    capabilities: ["transport.read", "transport.identity.read"],
  };
  const client = {
    query: async (sql, args) => {
      calls.push({ sql, args });
      return {
        rows: sql.startsWith("SELECT k.principal_id")
          ? [old]
          : [{ role: "principal" }],
      };
    },
  };
  const secret = crypto.randomBytes(32).toString("base64url");
  const input = {
    ...S,
    actor: uid(20),
    keyId: "next",
    oldKeyId: "old",
    capabilities: ["transport.read"],
  };
  await run(client, "credential-rotate", input, {
    STOPIQ_NEW_SERVICE_SECRET: secret,
  });
  const insert = calls.find((x) =>
    x.sql.startsWith("INSERT INTO stopiq_service_credentials"),
  );
  assert.equal(insert.args[1], old.principal_id);
  assert.equal(insert.args[2], hash(secret));
  assert.ok(!JSON.stringify(calls).includes(secret));
  assert.ok(calls.some((x) => x.sql.includes("interval '24 hours'")));
  assert.deepEqual(
    calls.find((x) => x.sql.startsWith("INSERT INTO stopiq_credential_scopes"))
      .args,
    ["next", S.tenantId, S.branchId],
  );
  await assert.rejects(
    run(
      client,
      "credential-rotate",
      { ...input, capabilities: ["transport.assignment.write"] },
      { STOPIQ_NEW_SERVICE_SECRET: secret },
    ),
    /broaden/,
  );
});
test("operator fails closed for cross-branch actors and remote connection strings", async () => {
  await assert.rejects(
    run({ query: async () => ({ rows: [] }) }, "grant", {
      ...OTHER,
      actor: uid(20),
      subject: uid(5),
      role: "transport_admin",
    }),
    /grantor/,
  );
  assert.throws(() =>
    connection({
      STOPIQ_LOCAL_DATABASE_URL:
        "postgresql://neon.example.invalid/stopiq_b2_test",
      STOPIQ_CONFIRM_LOCAL_SYNTHETIC: "yes",
    }),
  );
});
test("SQL branch snapshot rejects absent/ambiguous academic years and uninitialized student revisions", async () => {
  for (const years of [[], [{ id: uid(6) }, { id: uid(7) }]]) {
    const tx = new Tx({
      query: async (sql, args) => {
        assert.deepEqual(args, [S.tenantId, S.branchId]);
        return {
          rows: sql.includes("FROM branches")
            ? [{ name: "Synthetic", revision: 1, updated_at: new Date() }]
            : years,
        };
      },
    });
    await assert.rejects(tx.branch(S), (e) => e.status === 409);
  }
  const tx = new Tx({
    query: async (sql, args) => {
      assert.match(sql, /s.organization_id=\$1 AND s.branch_id=\$2/);
      assert.equal(args[0], S.tenantId);
      return { rows: [{ id: uid(100), revision: null }] };
    },
  });
  await assert.rejects(
    tx.students(S, { academicYearId: uid(6) }, null, 100),
    (e) => e.status === 503,
  );
});
test("live identity/session queries remain scoped even for revoked-scope tombstones", async () => {
  const state = { ...S, active: false, guardianLinks: [] };
  const queries = [];
  const tx = new Tx({
    query: async (sql, args) => {
      queries.push({ sql, args });
      return {
        rows: sql.startsWith("SELECT stopiq_refresh_identity")
          ? [{ state }]
          : [
              {
                id: uid(8),
                expires_at: new Date(Date.now() + 60000),
                revoked_at: null,
                superseded_by: null,
              },
            ],
      };
    },
  });
  assert.equal((await tx.identity(S, uid(5))).active, false);
  assert.deepEqual(queries[0].args, [S.tenantId, S.branchId, uid(5)]);
  await tx.session(S, { userId: uid(5), sessionId: uid(8) });
  assert.match(queries[1].sql, /u.organization_id=\$1/);
  assert.match(queries[1].sql, /branch_id=\$2/);
});
test("migration inventory is reversible and changes no existing columns, roles or constraints", () => {
  const dir = path.resolve(__dirname, "../../server/neon-api/migrations");
  const forward = ["020_stopiq_transport.sql", "021_stopiq_capture.sql"]
    .map((n) => fs.readFileSync(path.join(dir, n), "utf8"))
    .join("\n");
  const rollback = ["021_stopiq_capture.sql", "020_stopiq_transport.sql"]
    .map((n) => fs.readFileSync(path.join(dir, "rollback", n), "utf8"))
    .join("\n");
  assert.doesNotMatch(forward, /ALTER\s+TABLE|CREATE\s+ROLE|ALTER\s+ROLE/i);
  assert.match(forward, /capture_enabled boolean NOT NULL DEFAULT false/);
  for (const [, name] of forward.matchAll(/CREATE FUNCTION (\w+)/g))
    assert.ok(rollback.includes(`DROP FUNCTION ${name}(`), name);
  for (const [, name, table] of forward.matchAll(
    /CREATE TRIGGER (\w+) [^;]+? ON (\w+) /g,
  ))
    assert.ok(rollback.includes(`DROP TRIGGER ${name} ON ${table}`), name);
  assert.match(
    forward,
    /stopiq_one_active_assignment[\s\S]*?WHERE status='active'/,
  );
  assert.match(forward, /FOR UPDATE/);
  assert.match(forward, /immutable_stopiq_event/);
});
