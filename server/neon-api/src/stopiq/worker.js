const crypto = require("node:crypto");
const { destination, signerFromEnvironment } = require("./core");
const { PgStopiqStore } = require("./store");
function eventPayload(row) {
  const revision = Number(row.revision);
  if (!Number.isSafeInteger(revision) || revision < 0)
    throw Error("Invalid revision");
  return {
    tenantId: row.organization_id,
    branchId: row.branch_id,
    eventId: row.event_id,
    entity: row.entity,
    revision,
    occurredAt: new Date(row.occurred_at).toISOString(),
    ...(row.student_id ? { studentId: row.student_id } : {}),
    ...(row.subject ? { subject: row.subject } : {}),
  };
}
async function deliverBatch({
  store,
  sign,
  url,
  fetcher = fetch,
  owner = crypto.randomUUID(),
  random = Math.random,
  identityOnly = false,
}) {
  const target = destination(url);
  const rows = await store.claim(owner, 20, identityOnly);
  for (const row of rows) {
    let code = "receiver_unavailable",
      status = "pending";
    try {
      const signedEvent = sign("outbox", eventPayload(row));
      const response = await fetcher(target, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ signedEvent }),
      });
      // Only exact 200 acknowledges the contract. Never log remote bodies.
      if (response.status === 200) {
        status = "delivered";
        code = null;
      } else {
        code = `receiver_${response.status}`;
        if (
          response.status >= 400 &&
          response.status < 500 &&
          ![408, 429].includes(response.status)
        )
          status = "dead";
      }
      await response.body?.cancel();
    } catch {
      /* sanitized above; preserve immutable event for retries */
    }
    if (status === "pending" && row.attempts >= 12) status = "dead";
    const delay =
      Math.min(3600, 5 * 2 ** Math.min(row.attempts - 1, 10)) +
      Math.floor(random() * 5);
    await store.settle(row, owner, status, code, delay);
  }
  return rows.length;
}
function startStopiqWorker(options = {}) {
  const env = options.env ?? process.env;
  if (
    env.STOPIQ_ENABLED !== "true" ||
    env.STOPIQ_OUTBOX_DELIVERY_ENABLED !== "true"
  )
    return () => {};
  const store = options.store ?? new PgStopiqStore(require("../db").withClient);
  const sign = options.sign ?? signerFromEnvironment(env);
  const url = destination(env.STOPIQ_OUTBOX_URL).href;
  let busy = false,
    stopped = false,
    identityBusy = false,
    identityPending = false;
  const report = () =>
    console.warn(
      JSON.stringify({
        component: "stopiq_outbox",
        code: "worker_unavailable",
      }),
    );
  // Separate bounded lane: ordinary student-sync deliveries cannot block a new revocation nudge.
  async function nudge() {
    identityPending = true;
    if (identityBusy || stopped) return;
    identityBusy = true;
    try {
      while (identityPending && !stopped) {
        identityPending = false;
        const count = await deliverBatch({
          store,
          sign,
          url,
          fetcher: options.fetcher,
          identityOnly: true,
        });
        if (count === 20) identityPending = true;
      }
    } catch {
      report();
    } finally {
      identityBusy = false;
    }
  }
  const stopListening = options.listen
    ? options.listen(() => void nudge())
    : require("./wakeup").listenIdentityChanges(
        store.withClient,
        () => void nudge(),
      );
  const timer = setInterval(async () => {
    // Also retry identity rows when a nudge was lost or its immediate attempt failed.
    void nudge();
    if (busy || stopped) return;
    busy = true;
    try {
      await deliverBatch({ store, sign, url, fetcher: options.fetcher });
    } catch {
      report();
    } finally {
      busy = false;
    }
  }, 5000);
  timer.unref();
  return () => {
    stopped = true;
    clearInterval(timer);
    stopListening();
  };
}
module.exports = { eventPayload, deliverBatch, startStopiqWorker };
