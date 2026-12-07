// A dedicated LISTEN connection is a best-effort post-commit nudge, never the queue.
// Transaction-pooling proxies must provide a session-capable connection for LISTEN.
function listenIdentityChanges(withClient, wake, { retryMs = 5000 } = {}) {
  let stopped = false,
    releaseWait,
    timer;
  async function connect() {
    try {
      await withClient(async (client) => {
        let finish;
        const ended = new Promise((resolve) => {
          finish = resolve;
        });
        releaseWait = finish;
        const notification = (message) => {
          if (message.channel === "stopiq_identity_outbox" && !stopped) wake();
        };
        const failed = () => finish();
        client.on("notification", notification);
        client.on("error", failed);
        client.on("end", failed);
        try {
          await client.query("LISTEN stopiq_identity_outbox");
          if (!stopped) wake(); // Recover committed rows from before LISTEN/reconnection.
          if (stopped) finish();
          await ended;
        } finally {
          client.removeListener("notification", notification);
          client.removeListener("error", failed);
          client.removeListener("end", failed);
          await client.query("UNLISTEN stopiq_identity_outbox").catch(() => {});
          releaseWait = undefined;
        }
      });
    } catch {
      /* Polling and durable rows remain authoritative. Never expose connection details. */
    }
    if (!stopped) {
      timer = setTimeout(connect, retryMs);
      timer.unref();
    }
  }
  void connect();
  return () => {
    stopped = true;
    clearTimeout(timer);
    releaseWait?.();
  };
}
module.exports = { listenIdentityChanges };
