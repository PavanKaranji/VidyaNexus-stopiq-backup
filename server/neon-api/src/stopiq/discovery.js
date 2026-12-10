const { StopiqError, fail, exact, hash, boundedJson } = require("./core");
const { limiterIp } = require("./ip");
const { transportLogin } = require("./transport_login");
const { performance } = require("node:perf_hooks");
const { setTimeout: delay } = require("node:timers/promises");
const LOGIN_RESPONSE_FLOOR_MS = 200;
const { PgAuthStore } = require("../auth_store");
const keyFor = (s, subject) =>
  hash(JSON.stringify([subject, s.tenantId, s.branchId]));

async function names(tx, s, subject) {
  const rows = await tx.rows(
    `SELECT o.name AS school,b.name AS branch,
    coalesce(u.name,d.name) AS name FROM organizations o JOIN branches b ON b.organization_id=o.id
    LEFT JOIN users u ON u.id=$3 AND u.organization_id=o.id
    LEFT JOIN stopiq_driver_registrations d ON d.subject=$3 AND d.organization_id=o.id AND d.branch_id=b.id
    WHERE o.id=$1 AND b.id=$2 AND o.is_active AND b.is_active`,
    [s.tenantId, s.branchId, subject],
  );
  if (rows.length !== 1 || !rows[0].name) fail(403, "no_transport_access");
  return {
    displayName: rows[0].name,
    schoolName: rows[0].school,
    branchName: rows[0].branch,
  };
}
async function choices(tx, auth) {
  await tx.accessReady();
  const rows = await tx.rows(
    `SELECT m.organization_id,m.branch_id FROM stopiq_transport_memberships m
    JOIN users u ON u.id=m.subject AND u.organization_id=m.organization_id
    WHERE m.subject=$1 AND m.role<>'driver'
    ORDER BY m.organization_id,m.branch_id LIMIT 101`,
    [auth.userId],
  );
  if (rows.length > 100) fail(409, "scope_limit_exceeded");
  const result = [];
  for (const row of rows) {
    const s = { tenantId: row.organization_id, branchId: row.branch_id };
    await tx.ensureReady(s);
    await tx.session(s, auth);
    const identity = await tx.refreshIdentity(s, auth.userId);
    if (!identity.active || identity.role === "driver") continue;
    result.push({
      scopeKey: keyFor(s, auth.userId),
      ...(await names(tx, s, auth.userId)),
      roles: [identity.role],
      s,
      identity,
    });
  }
  if (!result.length)
    fail(403, rows.length ? "identity_revoked" : "no_transport_access");
  return result;
}
const publicChoice = ({ s, identity, ...item }) => item;
function mountDiscovery(
  router,
  { store, authenticate, addressPolicy, signIdentity, login },
) {
  function handler(kind, action) {
    return async (req, res) => {
      const started = performance.now();
      const responseFloor = async () => {
        if (kind === "login")
          await delay(
            Math.max(
              0,
              LOGIN_RESPONSE_FLOOR_MS - (performance.now() - started),
            ),
          );
      };
      try {
        await store.rate(`ip:${hash(limiterIp(req, addressPolicy))}`, 6000);
        const result = await action(req);
        await responseFloor();
        res
          .set("Cache-Control", "no-store")
          .type("application/json")
          .send(boundedJson(result));
      } catch (e) {
        let status = e instanceof StopiqError ? e.status : 503;
        let code = e instanceof StopiqError ? e.code : "dependency_unavailable";
        if (kind === "login" && e.code === "unauthenticated") {
          status = 401;
          code = "invalid_credentials";
        } else if (kind === "login" && e.code === "permission-denied") {
          status = 403;
          code = "account_unavailable";
        } else if (e.status === 429) {
          status = 429;
          code = "rate_limited";
        }
        await responseFloor();
        res
          .status(status)
          .set("Cache-Control", "no-store")
          .json({ error: { code, retryable: [429, 503].includes(status) } });
      }
    };
  }
  function session(req) {
    const token = /^Bearer ([^\s]{1,8192})$/.exec(
      req.headers.authorization ?? "",
    )?.[1];
    try {
      if (!token) fail(401, "invalid_session");
      return authenticate(token);
    } catch {
      fail(401, "invalid_session");
    }
  }
  router.post(
    "/identity/login",
    handler("login", async (req) => {
      exact(req.body, ["email", "password"]);
      await store.rate(`login-ip:${hash(limiterIp(req, addressPolicy))}`, 30);
      await store.transaction((tx) => tx.accessReady());
      if (
        typeof req.body.email !== "string" ||
        typeof req.body.password !== "string" ||
        req.body.email.length > 320 ||
        req.body.password.length > 1024
      )
        fail(422, "invalid_request");
      // Reuse existing login checks and channel guards; only the transport adapter
      // derives the existing channel from the ERP record. Never from client role.
      return login
        ? login(req)
        : store.withClient(async (client) => {
            const authStore = new PgAuthStore(client);
            return transportLogin(authStore, req.body, {
              ipAddress: limiterIp(req, addressPolicy),
              userAgent: req.headers["user-agent"] ?? null,
            });
          });
    }),
  );
  for (const kind of ["options", "assertions"])
    router.post(
      `/identity/${kind}`,
      handler(kind, async (req) => {
        exact(req.body, kind === "options" ? [] : ["scopeKey"]);
        if (
          req.body.scopeKey !== undefined &&
          (typeof req.body.scopeKey !== "string" ||
            !/^[a-f0-9]{64}$/.test(req.body.scopeKey))
        )
          fail(422, "invalid_request");
        const auth = session(req);
        await store.rate(`user:${auth.userId}`, 30);
        return store.transaction(async (tx) => {
          const available = await choices(tx, auth);
          if (kind === "options") {
            await tx.audit(
              available[0].s,
              auth.userId,
              "identity.options",
              "ok",
            );
            return {
              identityKey: hash(auth.userId),
              scopes: available.map(publicChoice),
            };
          }
          const selected = req.body.scopeKey
            ? available.find((c) => c.scopeKey === req.body.scopeKey)
            : available.length === 1
              ? available[0]
              : null;
          if (!selected) fail(403, "scope_not_available");
          // A user's scopes share one Firebase UID and a monotonic revision counter.
          // Selecting an older, still-current scope must not rewind that counter.
          const identity = await tx.selectIdentity(selected.s, auth.userId);
          if (!identity.active) fail(403, "identity_revoked");
          const assertion = signIdentity({ ...selected.s, identity });
          await tx.audit(selected.s, auth.userId, "identity.assertions", "ok");
          return { assertion };
        });
      }),
    );
}
module.exports = {
  mountDiscovery,
  choices,
  names,
  keyFor,
  publicChoice,
  LOGIN_RESPONSE_FLOOR_MS,
};
