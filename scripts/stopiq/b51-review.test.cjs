const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const { performance } = require("node:perf_hooks");
const {
  mountDiscovery,
  LOGIN_RESPONSE_FLOOR_MS,
} = require("../../server/neon-api/src/stopiq/discovery");
const {
  transportLogin,
  DUMMY_HASH,
} = require("../../server/neon-api/src/stopiq/transport_login");
const {
  hashPassword,
  verifyPassword,
} = require("../../server/neon-api/src/passwords");
const { StopiqError } = require("../../server/neon-api/src/stopiq/core");
const { ipPolicy } = require("../../server/neon-api/src/stopiq/ip");
const {
  mountStopiq,
  PREFIX,
} = require("../../server/neon-api/src/stopiq/routes");
async function serve(t, app) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  t.after(() => new Promise((r) => server.close(r)));
  return (path, body) =>
    fetch(`http://127.0.0.1:${server.address().port}${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
}
test("B5.1 unknown, known, inactive, locked and inactive-tenant wrong passwords share response and KDF/timing class", async (t) => {
  const passwordHash = await hashPassword("Synthetic-B51-only-123!");
  const known = {
    id: "synthetic",
    password_hash: passwordHash,
    is_active: true,
    role: "parent",
  };
  const users = {
    "known@test.invalid": known,
    "inactive@test.invalid": { ...known, is_active: false },
    "locked@test.invalid": {
      ...known,
      locked_until: new Date(Date.now() + 60000).toISOString(),
    },
    "tenant-off@test.invalid": { ...known, organization_is_active: false },
    "unset@test.invalid": { ...known, password_hash: null },
  };
  let work = [],
    attempts = [],
    rateKeys = [],
    limited = false;
  const store = {
    findUserByEmail: async (email) => users[email],
    countRecentFailedLogins: async () => ({
      email_failures: 0,
      ip_failures: 0,
    }),
    recordFailedPassword: async () => {},
    recordLoginAttempt: async (row) => attempts.push(row),
  };
  const app = express();
  app.use(express.json());
  mountDiscovery(app, {
    addressPolicy: ipPolicy({}),
    authenticate: () => {
      throw Error("unused");
    },
    store: {
      transaction: async (f) => f({ accessReady: async () => {} }),
      rate: async (key, limit) => {
        rateKeys.push([key, limit]);
        if (limited && key.startsWith("login-ip:"))
          throw new StopiqError(429, "rate_limited");
      },
    },
    login: (req) =>
      transportLogin(
        store,
        req.body,
        { ipAddress: "127.0.0.1" },
        {
          verifyPassword: async (hash, password) => {
            work.push(hash);
            return verifyPassword(hash, password);
          },
        },
      ),
  });
  const post = await serve(t, app),
    measurements = {};
  for (const email of ["unknown@test.invalid", ...Object.keys(users)]) {
    const start = performance.now(),
      before = work.length;
    const r = await post("/identity/login", { email, password: "incorrect" });
    const elapsed = performance.now() - start;
    assert.equal(r.status, 401, email);
    assert.deepEqual(await r.json(), {
      error: { code: "invalid_credentials", retryable: false },
    });
    assert.equal(
      work.length - before,
      1,
      "exactly one real Argon2 verification for every rejected credential",
    );
    assert.ok(
      elapsed >= LOGIN_RESPONSE_FLOOR_MS - 10,
      `${email}: ${elapsed} ms`,
    );
    measurements[email.split("@")[0]] = Math.round(elapsed);
  }
  assert.equal(work[0], DUMMY_HASH);
  assert.equal(work.at(-1), DUMMY_HASH);
  assert.equal(attempts.length, 6);
  assert.equal(
    new Set(
      rateKeys
        .filter(([key]) => key.startsWith("login-ip:"))
        .map(([key]) => key),
    ).size,
    1,
  );
  assert.ok(
    rateKeys.some(([key, n]) => key.startsWith("login-ip:") && n === 30),
  );
  limited = true;
  const before = work.length;
  for (const email of ["known@test.invalid", "unknown@test.invalid"]) {
    const r = await post("/identity/login", { email, password: "incorrect" });
    assert.equal(r.status, 429);
    assert.deepEqual(await r.json(), {
      error: { code: "rate_limited", retryable: true },
    });
  }
  assert.equal(
    work.length,
    before,
    "IP limiter denies before lookup/password work",
  );
  t.diagnostic(
    JSON.stringify({ localRejectedLoginMilliseconds: measurements }),
  );
});
test("B5.1 password proof is required before account policy errors; valid login retains ERP guards", async () => {
  const hash = await hashPassword("Synthetic-B51-only-123!");
  const store = {
    countRecentFailedLogins: async () => ({}),
    findUserByEmail: async () => ({
      id: "synthetic",
      is_active: true,
      password_hash: hash,
      role: "parent",
      organization_is_active: false,
    }),
  };
  await assert.rejects(
    transportLogin(
      store,
      { email: "known@test.invalid", password: "Synthetic-B51-only-123!" },
      { ipAddress: "127.0.0.1" },
    ),
    (e) => e.code === "permission-denied",
  );
  store.countRecentFailedLogins = async () => ({ email_failures: 5 });
  store.findUserByEmail = async () => {
    throw Error("must be rate limited before lookup");
  };
  await assert.rejects(
    transportLogin(
      store,
      { email: "unknown@test.invalid", password: "wrong" },
      { ipAddress: "127.0.0.1" },
    ),
    (e) => e.status === 429,
  );
});
test("B5.1 flags unset/false never mount identity login, options or phone discovery", async (t) => {
  for (const env of [
    {},
    { STOPIQ_ENABLED: "false", STOPIQ_ACCESS_ENABLED: "true" },
    { STOPIQ_ENABLED: "true", STOPIQ_ACCESS_ENABLED: "false" },
  ]) {
    const app = express();
    mountStopiq(app, {
      env,
      store: {
        rate: async () => {
          throw Error("must not use store");
        },
      },
    });
    const post = await serve(t, app);
    for (const route of [
      "/identity/login",
      "/identity/options",
      "/tenants/t/branches/b/identity/driver-option",
    ])
      assert.equal((await post(PREFIX + route, {})).status, 404);
  }
});
