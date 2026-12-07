const test = require("node:test"),
  assert = require("node:assert/strict"),
  path = require("node:path"),
  crypto = require("node:crypto");
const { fixture } = require("./harness.cjs");
const { S, OTHER, parent, uid, year } = require("./fixtures.cjs");
const root =
  process.env.STOPIQ_REPO ?? path.resolve(__dirname, "../../../StopIq");
const { HttpErpGateway } = require(path.join(root, "functions/lib/erp/http"));
const { verifyErpContract } = require(
  path.join(root, "functions/lib/erp/contract"),
);
const { verifyEnvelope, assertionSchema, outboxSchema } = require(
  path.join(root, "functions/lib/erp/signed"),
);
const { IdentityBridge } = require(path.join(root, "functions/lib/erp/bridge"));
const { deliverBatch } = require("../../server/neon-api/src/stopiq/worker");
function gateway(f) {
  return new HttpErpGateway({
    baseUrl: f.base,
    credentialId: f.store.key,
    serviceCredential: f.store.secret,
    scopes: [S],
    attempts: 1,
  });
}
test("actual StopIQ HTTP gateway contract against B2 routes: 101 students, guardians, classes, links, staff, identity", async (t) => {
  const f = await fixture(t, { count: 101 }),
    g = gateway(f);
  const result = await verifyErpContract(g, S, {
    studentIds: f.store.studentsData.map((s) => s.studentId),
    guardianUids: Object.fromEntries(
      f.store.studentsData.map((s) => [s.studentId, [`vn_${parent}`]]),
    ),
  });
  assert.equal(result.students.length, 101);
  assert.equal((await g.assignment(S, uid(100), year)).assignment, null);
  await g.assign(
    S,
    [
      {
        studentId: uid(100),
        routeId: "route-1",
        pickupStopId: "stop-1",
        dropStopId: "stop-2",
        academicYearId: year,
        status: "active",
      },
    ],
    "actual-gateway",
  );
  assert.equal(
    (await g.assignment(S, uid(100), year)).assignment.routeId,
    "route-1",
  );
  assert.equal((await g.staff(S)).items.length, 1);
  assert.equal((await g.identity(S, parent)).firebaseUid, `vn_${parent}`);
  await g.getBranch(S);
  f.store.version++;
  await assert.rejects(g.getStudentsByBranch(S), (e) => e.status === 409);
});
function memoryFirebase() {
  const data = new Map([
    [`erpSyncScopes/${S.tenantId}_${S.branchId}`, { ...S, enabled: true }],
  ]);
  const snapshot = (ref) => ({
    exists: data.has(ref.path),
    data: () => data.get(ref.path),
  });
  const db = {
    doc: (p) => ({ path: p, get: async () => snapshot({ path: p }) }),
    runTransaction: async (fn) => {
      const saved = structuredClone(data);
      try {
        return await fn({
          get: async (ref) => snapshot(ref),
          set: (ref, value) => data.set(ref.path, value),
          create: (ref, value) => {
            assert.ok(!data.has(ref.path));
            data.set(ref.path, value);
          },
          delete: (ref) => data.delete(ref.path),
        });
      } catch (e) {
        data.clear();
        for (const [k, v] of saved) data.set(k, v);
        throw e;
      }
    },
  };
  const rt = {
    ref: (p) => ({ set: async (value) => data.set("rt/" + p, value) }),
  };
  const auth = {
    setCustomUserClaims: async () => {},
    revokeRefreshTokens: async () => {},
    getUser: async () => ({ disabled: false }),
  };
  return { db, rt, auth, data };
}
test("ERP assertions verified by actual StopIQ verifier and bridge: expiry, one-use replay, tenant mismatch, live revocation", async (t) => {
  const f = await fixture(t),
    g = gateway(f),
    mem = memoryFirebase();
  const pair = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const bridge = new IdentityBridge(
    mem.db,
    mem.rt,
    mem.auth,
    f.signing.publicKeys,
    "stopiq:demo-stopiq",
    (s, subject) => g.identity(s, subject),
    async () => {},
    {
      account: "synthetic@demo-stopiq.iam.gserviceaccount.com",
      sign: async (bytes) => crypto.sign("RSA-SHA256", bytes, pair.privateKey),
    },
  );
  const token = (await (await f.assertion()).json()).assertion;
  const parsed = assertionSchema.parse(
    verifyEnvelope(
      token,
      "identity",
      f.signing.publicKeys,
      "stopiq:demo-stopiq",
    ),
  );
  assert.equal(parsed.exp - parsed.iat, 60);
  assert.throws(() =>
    verifyEnvelope(
      token,
      "identity",
      f.signing.publicKeys,
      "stopiq:demo-stopiq",
      parsed.exp,
    ),
  );
  const second = (await (await f.assertion()).json()).assertion;
  assert.notEqual(second, token);
  const result = await bridge.exchange(token, S);
  const nonceEntry = [...mem.data.entries()].find(([key]) =>
    key.startsWith("erpAssertionNonces/"),
  );
  assert.ok(nonceEntry);
  // expiresAt is token metadata, not an enforced deletion/TTL; an expired assertion cannot purge its receipt.
  const realNow = Date.now;
  try {
    Date.now = () => (parsed.exp + 6) * 1000;
    await assert.rejects(
      bridge.exchange(token, S),
      /invalid_signature_or_scope/,
    );
    assert.ok(mem.data.has(nonceEntry[0]));
  } finally {
    Date.now = realNow;
  }
  const indexConfig = require(path.join(root, "firestore.indexes.json"));
  assert.ok(
    !(indexConfig.fieldOverrides ?? []).some(
      (f) => f.collectionGroup === "erpAssertionNonces" && f.ttl,
    ),
  );
  const bridgeSource = require("node:fs").readFileSync(
    path.join(root, "functions/src/erp/bridge.ts"),
    "utf8",
  );
  assert.doesNotMatch(bridgeSource, /(?:delete\(nonce\)|nonce\.delete\()/);

  assert.equal(result.uid, `vn_${parent}`);
  await assert.rejects(bridge.exchange(token, S), /assertion_replayed/);
  await assert.rejects(bridge.exchange(second, OTHER), /scope_mismatch/);
  f.store.state = { ...f.store.state, active: false, revision: 2 };
  await assert.rejects(
    bridge.exchange(second, S),
    /identity_changed_or_revoked/,
  );
  assert.equal(mem.data.get(`bridgeAccess/vn_${parent}`).active, false);
  assert.equal((await f.assertion()).status, 403);
});
test("outbox worker emits the exact StopIQ signed-event schema", async (t) => {
  const f = await fixture(t);
  let received;
  await deliverBatch({
    store: {
      claim: async () => [
        {
          event_id: uid(50),
          organization_id: S.tenantId,
          branch_id: S.branchId,
          entity: "identity",
          subject: parent,
          revision: 2,
          occurred_at: new Date(),
          attempts: 1,
        },
      ],
      settle: async (_e, _owner, status) => assert.equal(status, "delivered"),
    },
    sign: f.signing.sign,
    url: f.base + "/receiver",
    fetcher: async (_url, init) => {
      received = outboxSchema.parse(
        verifyEnvelope(
          JSON.parse(init.body).signedEvent,
          "outbox",
          f.signing.publicKeys,
          "stopiq:demo-stopiq",
        ),
      );
      return new Response("", { status: 200 });
    },
  });
  assert.equal(received.subject, parent);
  assert.equal(received.kind, "outbox");
});
