const { test } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const {
  MemoryStore,
  keys,
  uid,
  S,
  OTHER,
  parent,
  year,
  sessionId,
} = require("./fixtures.cjs");
const {
  mountStopiq,
  PREFIX,
} = require("../../server/neon-api/src/stopiq/routes");
const { PgStopiqStore, Tx } = require("../../server/neon-api/src/stopiq/store");
const {
  deliverBatch,
  startStopiqWorker,
} = require("../../server/neon-api/src/stopiq/worker");
const { AuthService } = require("../../server/neon-api/src/auth_service");
const {
  signerFromEnvironment,
  hash,
} = require("../../server/neon-api/src/stopiq/core");
const { fixture } = require("./harness.cjs");

const link = {
  studentId: uid(100),
  routeId: "route-1",
  pickupStopId: "stop-1",
  dropStopId: "stop-2",
  academicYearId: year,
  status: "active",
};
test("flag is OFF by default; no DB/config/signing side effects", async (t) => {
  const f = await fixture(t, { flag: undefined }); // explicit empty flag below also tests default env
  const app = express();
  mountStopiq(app, {
    env: {},
    store: new Proxy(
      {},
      {
        get() {
          throw Error("unexpected access");
        },
      },
    ),
  });
  assert.equal(app._router, undefined);
  const off = await fixture(t, { flag: "false" });
  assert.equal((await off.call("/branch")).status, 404);
  assert.equal(off.store.audits.length, 0);
  assert.doesNotThrow(() => startStopiqWorker({ env: {} })());
});
test("scoped reads, pagination/revision, all nine operations and narrow errors", async (t) => {
  const { call, assertion, store } = await fixture(t);
  assert.equal((await call("/branch")).status, 200);
  const page = await (await call("/students?limit=1&revision=1")).json();
  assert.equal(page.students.length, 1);
  assert.equal(page.nextCursor, uid(100));
  assert.equal(page.students[0].photoUrl, null);
  assert.ok(!("dob" in page.students[0]));
  assert.equal(
    (await call(`/students?limit=1&revision=1&after=${page.nextCursor}`))
      .status,
    200,
  );
  assert.equal((await call("/students?limit=100&revision=0")).status, 409);
  for (const suffix of [
    `/students/${uid(100)}/guardians`,
    "/classes",
    `/students/${uid(100)}/transport?academicYearId=${year}`,
    "/staff?limit=50",
    `/identities/${parent}`,
  ])
    assert.equal((await call(suffix)).status, 200, suffix);
  assert.equal((await assertion()).status, 200);
  assert.equal(
    (
      await call("/transport-assignments", {
        method: "POST",
        body: { links: [link] },
        headers: { "Idempotency-Key": "cmd" },
      })
    ).status,
    200,
  );
  assert.ok(store.audits.some((a) => a.o === "assign" && a.outcome === "ok"));
  assert.equal((await call("/branch?sql=select")).status, 422);
});
test("cross-organization and cross-branch attempts fail, credentials/scopes/revocation enforced", async (t) => {
  const { call, store, assertion } = await fixture(t);
  assert.equal((await call("/branch", { s: OTHER })).status, 403);
  assert.equal(
    (await call("/branch", { s: { ...S, branchId: OTHER.branchId } })).status,
    403,
  );
  assert.equal(
    (
      await call("/branch", {
        headers: { Authorization: "Bearer " + "x".repeat(40) },
      })
    ).status,
    401,
  );
  store.capabilities = ["transport.read"];
  assert.equal((await call(`/identities/${parent}`)).status, 403);
  assert.equal(
    (
      await call("/transport-assignments", {
        method: "POST",
        body: { links: [link] },
        headers: { "Idempotency-Key": "cmd" },
      })
    ).status,
    403,
  );
  assert.equal(
    (await assertion({ ...S, role: "transport_admin" })).status,
    422,
  );
  assert.equal((await assertion(S, store.secret)).status, 401);
  store.revoked = true;
  assert.equal((await call("/branch")).status, 401);
});
test("assignment idempotency, changed body conflict and all-or-nothing outbox failure", async (t) => {
  const { call, store } = await fixture(t);
  const opts = {
    method: "POST",
    body: { links: [link] },
    headers: { "Idempotency-Key": "retry-key" },
  };
  const first = await (await call("/transport-assignments", opts)).json();
  assert.deepEqual(
    await (await call("/transport-assignments", opts)).json(),
    first,
  );
  assert.equal(store.events.length, 1);
  assert.equal(
    (
      await call("/transport-assignments", {
        ...opts,
        body: { links: [{ ...link, status: "inactive" }] },
      })
    ).status,
    409,
  );
  store.failOutbox = true;
  const before = structuredClone(store.studentsData);
  assert.equal(
    (
      await call("/transport-assignments", {
        ...opts,
        headers: { "Idempotency-Key": "fail-key" },
      })
    ).status,
    503,
  );
  assert.deepEqual(store.studentsData, before);
  assert.equal(store.events.length, 1);
  assert.equal(store.commands.size, 1);
});
test("identity assertions use live capabilities/session; deactivated, role-changed and other-tenant users fail", async (t) => {
  const { assertion, store } = await fixture(t);
  assert.equal((await assertion(OTHER)).status, 403);
  store.state.active = false;
  assert.equal((await assertion()).status, 403);
  store.state = {
    ...store.state,
    active: true,
    role: "driver",
    revision: 2,
    guardianLinks: [],
  };
  const signed = (await (await assertion()).json()).assertion;
  const payload = JSON.parse(Buffer.from(signed.split(".")[1], "base64url"));
  assert.equal(payload.identity.role, "driver");
  assert.equal(payload.identity.revision, 2);
  store.sessionActive = false;
  assert.equal((await assertion()).status, 403);
});
test("persistent per-principal limiter and audit avoid sensitive payloads", async (t) => {
  const { call, store } = await fixture(t);
  store.rates.set(`service:${store.principal}`, 2000);
  const response = await call("/branch");
  assert.equal(response.status, 429);
  assert.deepEqual(await response.json(), {
    error: { code: "rate_limited", retryable: true },
  });
  assert.ok(!JSON.stringify(store.audits).includes(store.secret));
});
test("Postgres transaction wrapper commits success and rolls back failure, never partial commit", async () => {
  const calls = [];
  const store = new PgStopiqStore(async (fn) =>
    fn({
      query: async (sql) => {
        calls.push(sql);
        return { rows: [] };
      },
    }),
  );
  await store.transaction(async (tx) => tx.c.query("synthetic_write"));
  assert.deepEqual(calls, [
    "BEGIN ISOLATION LEVEL REPEATABLE READ",
    "synthetic_write",
    "COMMIT",
  ]);
  calls.length = 0;
  await assert.rejects(
    store.transaction(async (tx) => {
      await tx.c.query("synthetic_write");
      throw Error("outbox fails");
    }),
  );
  assert.deepEqual(calls, [
    "BEGIN ISOLATION LEVEL REPEATABLE READ",
    "synthetic_write",
    "ROLLBACK",
  ]);
});
test("SQL repository rejects wrong tenant/scope/hash and expired/revoked chains", async () => {
  const secret = "z".repeat(43);
  let row = {
    secret_hash: hash(secret),
    allowed: false,
    capabilities: ["transport.read"],
    principal_id: uid(9),
  };
  const store = new PgStopiqStore(async (fn) =>
    fn({
      query: async (sql, args) => {
        assert.match(sql, /organization_id=\$2::uuid/);
        assert.deepEqual(args, ["key", S.tenantId, S.branchId]);
        return { rows: [row] };
      },
    }),
  );
  await assert.rejects(
    store.authorize("key", secret, S, "transport.read"),
    (e) => e.status === 403,
  );
  row.allowed = true;
  assert.equal(
    await store.authorize("key", secret, S, "transport.read"),
    uid(9),
  );
  await assert.rejects(
    store.authorize("key", "wrong", S, "transport.read"),
    (e) => e.status === 401,
  );
  for (const chain of [
    [],
    [{ revoked_at: new Date(), expires_at: new Date(Date.now() + 10000) }],
    [{ expires_at: new Date(0) }],
    [{ expires_at: new Date(Date.now() + 10000), superseded_by: uid(90) }],
  ]) {
    const tx = new Tx({
      query: async (sql, args) => {
        assert.match(sql, /u.organization_id=\$1/);
        assert.equal(args[0], S.tenantId);
        return { rows: chain };
      },
    });
    await assert.rejects(
      tx.session(S, { userId: parent, sessionId }),
      (e) => e.status === 403,
    );
  }
});
test("outbox retries preserve event semantics, fresh nonce, lease, dead-letter and acknowledgement rules", async () => {
  const signing = keys(),
    event = {
      event_id: uid(50),
      organization_id: S.tenantId,
      branch_id: S.branchId,
      entity: "student",
      student_id: uid(100),
      revision: 2,
      occurred_at: "2026-01-01T00:00:00Z",
      attempts: 1,
    };
  const settled = [],
    payloads = [];
  const store = {
    claim: async () => [event],
    settle: async (...args) => settled.push(args),
  };
  for (const status of [503, 429, 200, 409])
    await deliverBatch({
      store,
      sign: signing.sign,
      url: "http://127.0.0.1:9999/demo",
      random: () => 0,
      fetcher: async (_url, opts) => {
        payloads.push(
          JSON.parse(
            Buffer.from(
              JSON.parse(opts.body).signedEvent.split(".")[1],
              "base64url",
            ),
          ),
        );
        return new Response("", { status });
      },
    });
  assert.deepEqual(
    settled.map((x) => x[2]),
    ["pending", "pending", "delivered", "dead"],
  );
  assert.equal(new Set(payloads.map((p) => p.jti)).size, 4);
  assert.equal(new Set(payloads.map((p) => p.eventId)).size, 1);
  assert.equal(new Set(payloads.map((p) => p.occurredAt)).size, 1);
  assert.equal(settled[0][4], 5);
  event.attempts = 12;
  await deliverBatch({
    store,
    sign: signing.sign,
    url: "http://localhost/demo",
    fetcher: async () => {
      throw Error("offline");
    },
  });
  assert.equal(settled.at(-1)[2], "dead");
  await assert.rejects(
    deliverBatch({
      store,
      sign: signing.sign,
      url: "http://real-host.invalid/demo",
    }),
  );
});
test("key activation, retirement and scope restrict signing", () => {
  const k = keys();
  const sign = signerFromEnvironment(k.config);
  assert.throws(() =>
    sign("identity", { ...OTHER }, Math.floor(Date.now() / 1000)),
  );
  assert.throws(() => sign("identity", { ...S }, 0));
  assert.throws(() =>
    sign("identity", { ...S }, Number(k.config.STOPIQ_IDENTITY_NOT_AFTER)),
  );
});
