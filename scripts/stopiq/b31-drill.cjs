const assert = require("node:assert/strict"),
  http = require("node:http"),
  fs = require("node:fs");
const {
  startStopiqWorker,
} = require("../../server/neon-api/src/stopiq/worker");
const {
  listenIdentityChanges,
} = require("../../server/neon-api/src/stopiq/wakeup");
const { verifyEnvelope } = require("../../../StopIq/functions/lib/erp/signed");
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(check, timeout = 20000) {
  const deadline = Date.now() + timeout;
  while (!(await check())) {
    if (Date.now() > deadline) throw Error("Local revocation drill timed out");
    await pause(20);
  }
}
module.exports = async function drill({ t, c, store, S, subject, signing }) {
  await t.test(
    "B3.1 post-commit nudge latency, rollback silence and durable retry after immediate failure",
    async () => {
      await c.query(
        "UPDATE stopiq_outbox SET status='delivered' WHERE status='pending'",
      );
      const firebase=process.env.STOPIQ_B31_EMULATORS==='true'?await require('./b31-firebase-receiver.cjs')({store,S,subject,signing}):null;
      let ready = false,
        failNext = false,
        failedAt,
        lastDelivery = 0,
        requests = 0;
      const samples = [];
      const server = http.createServer(async (req, res) => {
        try {
          let raw = "";
          for await (const chunk of req) raw += chunk;
          const event = verifyEnvelope(
            JSON.parse(raw).signedEvent,
            "outbox",
            signing.publicKeys,
            "stopiq:demo-stopiq",
          );
          if (event.subject === subject) {
            requests++;
            if (failNext) {
              failNext = false;
              failedAt = performance.now();
              res.writeHead(503);
              res.end("{}");
              return;
            }
            const state = await store.transaction((tx) =>
              tx.identity(S, subject),
            );
            if (!state.active) {
              if(firebase)await firebase.receive(JSON.parse(raw).signedEvent);
              lastDelivery = performance.now();
            }
          }
          res.writeHead(200);
          res.end("{}");
        } catch {
          res.writeHead(503);
          res.end("{}");
        }
      });
      await new Promise((r) => server.listen(0, "127.0.0.1", r));
      const stop = startStopiqWorker({
        store,
        sign: signing.sign,
        env: {
          STOPIQ_ENABLED: "true",
          STOPIQ_OUTBOX_DELIVERY_ENABLED: "true",
          STOPIQ_OUTBOX_URL: `http://127.0.0.1:${server.address().port}`,
        },
        listen: (wake) =>
          listenIdentityChanges(store.withClient, () => {
            ready = true;
            wake();
          }),
      });
      try {
        await until(() => ready);
        const update = (active) =>
          c.query(
            "UPDATE stopiq_transport_memberships SET active=$4 WHERE organization_id=$1 AND branch_id=$2 AND subject=$3",
            [S.tenantId, S.branchId, subject, active],
          );
        const count = requests;
        await c.query("BEGIN");
        await update(false);
        await pause(150);
        assert.equal(requests, count, "never deliver before commit");
        await c.query("ROLLBACK");
        await pause(150);
        assert.equal(requests, count, "rollback cannot emit a revocation");
        for (let i = 0; i < 10; i++) {
          await update(true);
          await until(
            async () =>
              !(
                await c.query(
                  "SELECT 1 FROM stopiq_outbox WHERE subject=$1 AND status IN ('pending','leased')",
                  [subject],
                )
              ).rowCount,
          );
          if(firebase)await firebase.arm();
          lastDelivery = 0;
          await c.query("BEGIN");
          await update(false);
          const start = performance.now();
          await c.query("COMMIT");
          await until(() => lastDelivery > 0);
          samples.push(lastDelivery - start);
          await until(
            async () =>
              !(
                await c.query(
                  "SELECT 1 FROM stopiq_outbox WHERE subject=$1 AND status IN ('pending','leased')",
                  [subject],
                )
              ).rowCount,
          );
        }
        await update(true);
        await until(
          async () =>
            !(
              await c.query(
                "SELECT 1 FROM stopiq_outbox WHERE subject=$1 AND status IN ('pending','leased')",
                [subject],
              )
            ).rowCount,
        );
        if(firebase)await firebase.arm();
        failNext = true;
        lastDelivery = 0;
        const failureStart = performance.now();
        await update(false);
        await until(() => failedAt !== undefined);
        await until(
          async () =>
            !!(
              await c.query(
                "SELECT 1 FROM stopiq_outbox WHERE subject=$1 AND status='pending' AND attempts=1 AND last_error_code='receiver_503'",
                [subject],
              )
            ).rowCount,
        );
        assert.equal(
          (await store.transaction((tx) => tx.identity(S, subject))).active,
          false,
          "delivery failure never rolls back ERP revoke",
        );
        await until(() => lastDelivery > 0);
        const recoveryMs = lastDelivery - failureStart;
        assert.ok(recoveryMs >= 5000 && recoveryMs < 20000);
        const sorted = [...samples].sort((a, b) => a - b);
        const result = {
          node: process.version,
          samples: 10,
          unit: "ms",
          boundary: firebase ? "COMMIT submission through real signed receiver to cached RTDB token denied" : "COMMIT submission to signed local HTTP receiver verifying revoked ERP identity",
          median: sorted[4],
          p95: sorted[9],
          max: sorted[9],
          samplesMs: samples,
          immediateFailureRecoveryMs: recoveryMs,
          pollMs: 5000,
          httpTimeoutMs: 5000,
          leaseRecoveryMs: 120000,
        };
        fs.writeFileSync(
          "/tmp/stopiq-b31-outbox-latency.json",
          JSON.stringify(result, null, 2),
        );
        console.log(JSON.stringify(result));
      } finally {
        stop();
        await new Promise((r) => server.close(r));
        await firebase?.close();
      }
    },
  );
};
