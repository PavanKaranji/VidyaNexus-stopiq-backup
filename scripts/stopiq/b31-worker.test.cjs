const test = require("node:test"),
  assert = require("node:assert/strict");
const {
  deliverBatch,
  startStopiqWorker,
} = require("../../server/neon-api/src/stopiq/worker");
const { PgStopiqStore } = require("../../server/neon-api/src/stopiq/store");
const row = {
  organization_id: "t",
  branch_id: "b",
  event_id: "e",
  entity: "identity",
  subject: "u",
  revision: 1,
  occurred_at: new Date(),
};
test("B3.1 nudge remains default-off and never starts a listener without delivery opt-in", () => {
  let calls = 0;
  const stop = startStopiqWorker({
    env: { STOPIQ_ENABLED: "true" },
    listen: () => {
      calls++;
      return () => {};
    },
  });
  stop();
  assert.equal(calls, 0);
});
test("B3.1 prolonged outage preserves event and reaches existing dead-letter threshold; bounded backoff", async () => {
  for (const attempts of [1, 11, 12]) {
    let settled;
    const store = {
      claim: async (_owner, _batch, identityOnly) => {
        assert.equal(identityOnly, true);
        return [{ ...row, attempts }];
      },
      settle: async (...args) => {
        settled = args;
      },
    };
    await deliverBatch({
      store,
      sign: () => "synthetic",
      url: "http://127.0.0.1:1234",
      identityOnly: true,
      random: () => 0.999,
      fetcher: async () => ({ status: 503 }),
    });
    assert.equal(settled[2], attempts === 12 ? "dead" : "pending");
    assert.equal(settled[3], "receiver_503");
    assert.equal(settled[4], attempts === 1 ? 9 : 3604);
    assert.equal(settled[0].event_id, "e");
  }
});
test("B3.1 identity fast lane shares durable leases and cannot steal an unexpired claim", async () => {
  let sql, args;
  const store = new PgStopiqStore(async (fn) =>
    fn({
      query: async (s, a) => {
        sql = s;
        args = a;
        return { rows: [] };
      },
    }),
  );
  await store.claim("owner", 20, true);
  assert.match(sql, /FOR UPDATE SKIP LOCKED/);
  assert.match(sql, /lease_until<now\(\)/);
  assert.match(sql, /interval '2 minutes'/);
  assert.match(sql, /entity='identity'/);
  assert.deepEqual(args, ["owner", 20, true]);
});
