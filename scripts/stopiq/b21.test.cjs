const test = require("node:test"),
  assert = require("node:assert/strict"),
  crypto = require("node:crypto"),
  path = require("node:path"),
  fs = require("node:fs");
const { fixture } = require("./harness.cjs");
const { S, parent, uid, year, keys } = require("./fixtures.cjs");
const { Tx } = require("../../server/neon-api/src/stopiq/store");
const {
  boundedJson,
  MAX_RESPONSE_BYTES,
  hash,
  signerFromEnvironment,
} = require("../../server/neon-api/src/stopiq/core");
const {
  address,
  ipPolicy,
  limiterIp,
} = require("../../server/neon-api/src/stopiq/ip");
const root =
  process.env.STOPIQ_REPO ?? path.resolve(__dirname, "../../../StopIq");
const { verifyEnvelope, assertionSchema, outboxSchema } = require(
  path.join(root, "functions/lib/erp/signed"),
);
const link = {
  studentId: uid(100),
  routeId: "route-1",
  pickupStopId: "stop-1",
  dropStopId: "stop-2",
  academicYearId: year,
  status: "active",
};
test("B2.1 credential revocation between preliminary auth and assignment transaction cannot commit", async (t) => {
  const f = await fixture(t);
  f.store.beforeTransaction = async () => {
    f.store.revoked = true;
  };
  const response = await f.call("/transport-assignments", {
    method: "POST",
    headers: { "Idempotency-Key": "raced" },
    body: { links: [link] },
  });
  assert.equal(response.status, 401);
  assert.equal(f.store.commands.size, 0);
  assert.equal(f.store.events.length, 0);
  assert.equal(f.store.studentsData[0].transport, null);
  assert.ok(!f.store.audits.some((a) => a.outcome === "ok"));
});
test("B2.1 capability loss mid-request is denied; success audit failure rolls back assignment/outbox/command", async (t) => {
  const f = await fixture(t);
  const request = () =>
    f.call("/transport-assignments", {
      method: "POST",
      headers: { "Idempotency-Key": "atomic" },
      body: { links: [link] },
    });
  f.store.beforeTransaction = async () => {
    f.store.capabilities = ["transport.read"];
  };
  assert.equal((await request()).status, 403);
  assert.equal(f.store.commands.size, 0);
  f.store.beforeTransaction = null;
  f.store.capabilities.push("transport.assignment.write");
  f.store.failSuccessAudit = true;
  assert.equal((await request()).status, 503);
  assert.equal(f.store.commands.size, 0);
  assert.equal(f.store.events.length, 0);
  assert.equal(f.store.studentsData[0].transport, null);
  f.store.failSuccessAudit = false;
  assert.equal((await request()).status, 200);
  assert.equal(f.store.commands.size, 1);
  assert.equal(f.store.events.length, 1);
  assert.equal(f.store.audits.filter((a) => a.outcome === "ok").length, 1);
});
test("B2.1 SQL revalidation locks credential and scope, checks capability and expiry after locks", async () => {
  const secret = crypto.randomBytes(32).toString("base64url");
  const queries = [];
  let clock = new Date();
  const row = {
    principal_id: uid(9),
    secret_hash: hash(secret),
    revoked_at: null,
    not_before: new Date(Date.now() - 10000),
    expires_at: new Date(Date.now() + 10000),
    capabilities: ["transport.assignment.write"],
  };
  const tx = new Tx({
    query: async (sql, args) => {
      queries.push({ sql, args });
      return {
        rows: sql.includes("FROM stopiq_service_credentials")
          ? [row]
          : sql.includes("clock_timestamp")
            ? [{ checked_at: clock }]
            : [{ granted: 1 }],
      };
    },
  });
  assert.equal(
    await tx.authorizeCredential(
      "key",
      secret,
      S,
      "transport.assignment.write",
    ),
    uid(9),
  );
  assert.match(queries[0].sql, /FOR SHARE OF k/);
  assert.match(queries[1].sql, /FOR SHARE/);
  assert.deepEqual(queries[1].args, ["key", S.tenantId, S.branchId]);
  assert.match(queries[2].sql, /clock_timestamp/);
  clock = new Date(Date.now() + 20000);
  await assert.rejects(
    tx.authorizeCredential("key", secret, S, "transport.assignment.write"),
    (e) => e.status === 401,
  );
  await tx.audit(S, uid(9), "assign", "ok");
  assert.match(queries.at(-1).sql, /INSERT INTO stopiq_audit/);
});
test("B2.1 GET identity never refreshes authority; POST issuance does; stale read fails closed", async (t) => {
  const f = await fixture(t);
  const before = structuredClone({
    state: f.store.state,
    events: f.store.events,
    version: f.store.version,
  });
  assert.equal((await f.call(`/identities/${parent}`)).status, 200);
  assert.equal(f.store.refreshes ?? 0, 0);
  assert.deepEqual(
    { state: f.store.state, events: f.store.events, version: f.store.version },
    before,
  );
  assert.equal((await f.assertion()).status, 200);
  assert.equal(f.store.refreshes, 1);
  const tx = new Tx({
    query: async (sql) => {
      assert.match(sql, /^SELECT stopiq_read_identity/);
      return { rows: [{ state: { stale: true } }] };
    },
  });
  await assert.rejects(
    tx.identity(S, parent),
    (e) => e.status === 503 && e.code === "identity_refresh_required",
  );
  const migration = fs.readFileSync(
    path.resolve(
      __dirname,
      "../../server/neon-api/migrations/022_stopiq_read_identity.sql",
    ),
    "utf8",
  );
  assert.match(migration, /STABLE LANGUAGE plpgsql/);
  assert.doesNotMatch(
    migration,
    /\b(?:INSERT INTO|UPDATE\s+stopiq_|DELETE FROM)\b/,
  );
});
test("B2.1 ERP enforces decimal 2 MB UTF-8 boundary and page caps before sending or committing", async (t) => {
  assert.equal(
    Buffer.byteLength(boundedJson("x".repeat(MAX_RESPONSE_BYTES - 2))),
    MAX_RESPONSE_BYTES,
  );
  assert.throws(
    () => boundedJson("x".repeat(MAX_RESPONSE_BYTES - 1)),
    (e) => e.code === "response_too_large",
  );
  assert.throws(
    () => boundedJson("ಕ".repeat(700000)),
    (e) => e.code === "response_too_large",
  );
  const f = await fixture(t);
  for (const suffix of [
    "/students?limit=101&revision=1",
    "/students?limit=0&revision=1",
    "/students?limit=1.1&revision=1",
    "/staff?limit=51",
  ])
    assert.equal((await f.call(suffix)).status, 422);
  f.store.branch = async () => ({
    ...S,
    name: "ಕ".repeat(700000),
    academicYearId: year,
    revision: 1,
    updatedAt: new Date().toISOString(),
  });
  const response = await f.call("/branch");
  assert.equal(response.status, 422);
  assert.equal((await response.json()).error.code, "response_too_large");
  const tx = new Tx({
    query: async () => ({
      rows: Array(2001).fill({ id: uid(7), grade: 4, section: "A" }),
    }),
  });
  await assert.rejects(tx.classes(S, { revision: 1 }), (e) => e.status === 409);
});
test("B2.1 separate Ed25519 material and kid are mandatory; actual verifier rejects cross-purpose forgery", () => {
  const k = keys();
  assert.notEqual(
    k.config.STOPIQ_IDENTITY_KEY_ID,
    k.config.STOPIQ_OUTBOX_KEY_ID,
  );
  assert.throws(
    () =>
      signerFromEnvironment({
        ...k.config,
        STOPIQ_OUTBOX_KEY_ID: k.config.STOPIQ_IDENTITY_KEY_ID,
      }),
    /distinct/,
  );
  assert.throws(
    () =>
      signerFromEnvironment({
        ...k.config,
        STOPIQ_OUTBOX_PRIVATE_KEY: k.config.STOPIQ_IDENTITY_PRIVATE_KEY,
      }),
    /distinct/,
  );
  const data = {
    ...S,
    eventId: uid(70),
    entity: "branch",
    revision: 1,
    occurredAt: new Date().toISOString(),
  };
  const out = k.sign("outbox", data);
  assert.equal(
    outboxSchema.parse(
      verifyEnvelope(out, "outbox", k.publicKeys, "stopiq:demo-stopiq"),
    ).kind,
    "outbox",
  );
  assert.throws(() =>
    verifyEnvelope(out, "identity", k.publicKeys, "stopiq:demo-stopiq"),
  );
  const identity = k.sign("identity", {
    ...S,
    identity: {
      ...S,
      subject: parent,
      firebaseUid: `vn_${parent}`,
      role: "parent",
      active: true,
      revision: 1,
      guardianLinks: [],
    },
  });
  assert.equal(
    assertionSchema.parse(
      verifyEnvelope(identity, "identity", k.publicKeys, "stopiq:demo-stopiq"),
    ).kind,
    "identity",
  );
  assert.throws(() =>
    verifyEnvelope(identity, "outbox", k.publicKeys, "stopiq:demo-stopiq"),
  );
  assert.throws(() =>
    verifyEnvelope(identity, "identity", k.publicKeys, "stopiq:wrong"),
  );
  // Holder of the outbox private key cannot relabel an envelope as identity.
  const [header, payload] = out.split(".");
  const body = JSON.parse(Buffer.from(payload, "base64url"));
  body.kind = "identity";
  const input =
    header + "." + Buffer.from(JSON.stringify(body)).toString("base64url");
  const forged =
    input +
    "." +
    crypto
      .sign(null, Buffer.from(input), k.config.STOPIQ_OUTBOX_PRIVATE_KEY)
      .toString("base64url");
  assert.throws(() =>
    verifyEnvelope(forged, "identity", k.publicKeys, "stopiq:demo-stopiq"),
  );
});
test("B2.1 rotation overlap accepts old/new kids per purpose and retires old keys", () => {
  const old = keys("old"),
    next = keys("new"),
    ring = [...old.publicKeys, ...next.publicKeys],
    now = Math.floor(Date.now() / 1000);
  for (const purpose of ["identity", "outbox"])
    for (const signer of [old, next]) {
      const token = signer.sign(purpose, { ...S });
      assert.equal(
        verifyEnvelope(token, purpose, ring, "stopiq:demo-stopiq").kind,
        purpose,
      );
      const retired = ring.map((k) =>
        k.kid.startsWith("old-") ? { ...k, notAfter: now } : k,
      );
      if (signer === old)
        assert.throws(() =>
          verifyEnvelope(token, purpose, retired, "stopiq:demo-stopiq"),
        );
      else
        assert.doesNotThrow(() =>
          verifyEnvelope(token, purpose, retired, "stopiq:demo-stopiq"),
        );
    }
});
test("B2.1 Render model: trusted nearest hop only; direct/untrusted peers cannot spoof limiter buckets", () => {
  const proxy = ipPolicy({
      TRUST_PROXY_HOPS: "1",
      STOPIQ_TRUSTED_INGRESS_CIDRS: "10.0.0.0/24",
    }),
    direct = ipPolicy({});
  const req = (peer, xff) => ({
    socket: { remoteAddress: peer },
    headers: { "x-forwarded-for": xff },
  });
  assert.equal(
    limiterIp(req("10.0.0.2", "198.51.100.1, 203.0.113.9"), proxy),
    "203.0.113.9",
  );
  assert.equal(
    limiterIp(req("10.0.0.2", "192.0.2.99, 203.0.113.9"), proxy),
    "203.0.113.9",
  );
  assert.equal(
    limiterIp(req("192.0.2.10", "198.51.100.1"), proxy),
    "192.0.2.10",
  );
  assert.equal(limiterIp(req("10.0.0.2", "198.51.100.1"), direct), "10.0.0.2");
  for (const invalid of [
    undefined,
    "garbage",
    "203.0.113.9:443",
    "203.0.113.9, invalid",
  ])
    assert.equal(limiterIp(req("10.0.0.2", invalid), proxy), "10.0.0.2");
  assert.throws(() => ipPolicy({ TRUST_PROXY_HOPS: "1" }), /CIDRS/);
  assert.throws(() =>
    ipPolicy({
      TRUST_PROXY_HOPS: "1",
      STOPIQ_TRUSTED_INGRESS_CIDRS: "0.0.0.0/0",
    }),
  );
  assert.equal(
    address("::ffff:192.0.2.10").bucket,
    address("192.0.2.10").bucket,
  );
  assert.equal(
    address("2001:db8:abcd:1234::1").bucket,
    address("2001:0db8:abcd:1234:ffff::2").bucket,
  );
  assert.notEqual(
    address("2001:db8:abcd:1234::1").bucket,
    address("2001:db8:abcd:1235::1").bucket,
  );
});
test("B2.1 forged leftmost XFF values cannot reset the API IP limit", async (t) => {
  const f = await fixture(t, {
    env: {
      TRUST_PROXY_HOPS: "1",
      STOPIQ_TRUSTED_INGRESS_CIDRS: "127.0.0.1/32",
    },
  });
  f.store.rates.set("ip:" + hash("203.0.113.9"), 6000);
  for (const spoof of ["198.51.100.1", "192.0.2.99"])
    assert.equal(
      (
        await f.call("/branch", {
          headers: { "X-Forwarded-For": `${spoof}, 203.0.113.9` },
        })
      ).status,
      429,
    );
});
