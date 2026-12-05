const express = require("express");
const { PgStopiqStore } = require("./store");
const {
  StopiqError,
  fail,
  uuid,
  id,
  exact,
  scope,
  hash,
  signerFromEnvironment,
} = require("./core");
const PREFIX = "/api/integrations/stopiq/v1";
function createStopiqRouter(options = {}) {
  const router = express.Router();
  const store = options.store ?? new PgStopiqStore(require("../db").withClient);
  const env = options.env ?? process.env;
  let sign = options.sign;
  const authenticate =
    options.authenticate ??
    ((token) =>
      new (require("../auth_service").AuthService)({}).verifyAccessToken(
        token,
      ));
  router.use(express.json({ limit: "128kb", strict: true }));
  const scoped = "/tenants/:tenantId/branches/:branchId";
  function endpoint(operation, capability, action) {
    return async (req, res) => {
      let s, principal;
      try {
        // Shared SQL limiter bounds both invalid-credential attacks and valid callers across replicas.
        await store.rate(
          `ip:${hash(req.ip ?? req.socket.remoteAddress ?? "unknown")}`,
          6000,
        );
        s = scope(
          req.params.tenantId ?? req.body?.tenantId,
          req.params.branchId ?? req.body?.branchId,
        );
        const match = /^Bearer ([^\s]{1,8192})$/.exec(
          req.headers.authorization ?? "",
        );
        if (!match) fail(401, "invalid_credential");
        let auth;
        if (capability) {
          const key = req.headers["x-stopiq-key-id"];
          if (
            typeof key !== "string" ||
            !/^[A-Za-z0-9_-]{1,64}$/.test(key) ||
            match[1].length < 32
          )
            fail(401, "invalid_credential");
          principal = await store.authorize(key, match[1], s, capability);
        } else {
          exact(req.body, ["tenantId", "branchId"]);
          try {
            auth = authenticate(match[1]);
          } catch {
            fail(401, "invalid_session");
          }
          if (!uuid(auth.userId) || !uuid(auth.sessionId))
            fail(401, "invalid_session");
          principal = auth.userId;
        }
        await store.rate(
          `${capability ? "service" : "user"}:${principal}`,
          capability ? 2000 : 30,
        );
        const result = await store.transaction(async (tx) => {
          await tx.ensureReady(s);
          const branch = ["identity", "assertion"].includes(operation)
            ? undefined
            : await tx.branch(s);
          return action({ req, tx, s, branch, principal, auth });
        });
        await store.audit(s, principal, operation, "ok");
        res.set("Cache-Control", "no-store").json(result);
      } catch (error) {
        const safe =
          error instanceof StopiqError
            ? error
            : new StopiqError(503, "dependency_unavailable");
        try {
          await store.audit(s, principal, operation, safe.code);
        } catch {
          /* No raw error/PII in fallback logs. */
        }
        res
          .status(safe.status)
          .set("Cache-Control", "no-store")
          .json({
            error: {
              code: safe.code,
              retryable: [429, 503].includes(safe.status),
            },
          });
      }
    };
  }
  const read = (name, action) => endpoint(name, "transport.read", action);
  const checkId = (value) => {
    if (!uuid(value)) fail(422, "invalid_id");
    return value.toLowerCase();
  };
  const pagination = (q, max, revision = false) => {
    exact(q, revision ? ["limit", "after", "revision"] : ["limit", "after"]);
    if (
      typeof q.limit !== "string" ||
      !/^\d+$/.test(q.limit) ||
      Number(q.limit) < 1 ||
      Number(q.limit) > max
    )
      fail(422, "invalid_limit");
    if (q.after !== undefined) checkId(q.after);
    return [q.after, Number(q.limit)];
  };
  router.get(
    `${scoped}/branch`,
    read("branch", ({ req, branch }) => {
      exact(req.query, []);
      return branch;
    }),
  );
  router.get(
    `${scoped}/students`,
    read("students", ({ req, tx, s, branch }) => {
      const [after, limit] = pagination(req.query, 100, true);
      if (
        typeof req.query.revision !== "string" ||
        !/^\d+$/.test(req.query.revision) ||
        !Number.isSafeInteger(Number(req.query.revision))
      )
        fail(422, "invalid_revision");
      if (Number(req.query.revision) !== branch.revision)
        fail(409, "snapshot_changed");
      return tx.students(s, branch, after, limit);
    }),
  );
  router.get(
    `${scoped}/students/:studentId/guardians`,
    read("guardians", ({ req, tx, s, branch }) => {
      exact(req.query, []);
      return tx.guardians(s, branch, checkId(req.params.studentId));
    }),
  );
  router.get(
    `${scoped}/classes`,
    read("classes", ({ req, tx, s, branch }) => {
      exact(req.query, []);
      return tx.classes(s, branch);
    }),
  );
  router.get(
    `${scoped}/students/:studentId/transport`,
    read("assignment", ({ req, tx, s, branch }) => {
      exact(req.query, ["academicYearId"]);
      return tx.assignment(
        s,
        branch,
        checkId(req.params.studentId),
        checkId(req.query.academicYearId),
      );
    }),
  );
  router.post(
    `${scoped}/transport-assignments`,
    endpoint(
      "assign",
      "transport.assignment.write",
      ({ req, tx, s, principal }) => {
        exact(req.body, ["links"]);
        const links = req.body.links;
        const commandId = req.headers["idempotency-key"];
        if (
          !id(commandId) ||
          !Array.isArray(links) ||
          links.length < 1 ||
          links.length > 100
        )
          fail(422, "invalid_assignment");
        for (const link of links) {
          exact(link, [
            "studentId",
            "routeId",
            "pickupStopId",
            "dropStopId",
            "academicYearId",
            "status",
          ]);
          checkId(link.studentId);
          checkId(link.academicYearId);
          if (
            !["routeId", "pickupStopId", "dropStopId"].every((k) =>
              id(link[k]),
            ) ||
            !["active", "inactive"].includes(link.status)
          )
            fail(422, "invalid_assignment");
        }
        if (
          new Set(links.map((l) => l.studentId.toLowerCase())).size !==
          links.length
        )
          fail(422, "duplicate_student");
        return tx.assign(
          s,
          principal,
          commandId,
          links.map((l) => ({
            ...l,
            studentId: l.studentId.toLowerCase(),
            academicYearId: l.academicYearId.toLowerCase(),
          })),
        );
      },
    ),
  );
  router.get(
    `${scoped}/staff`,
    read("staff", ({ req, tx, s }) => {
      const [after, limit] = pagination(req.query, 50);
      return tx.staff(s, after, limit);
    }),
  );
  router.get(
    `${scoped}/identities/:subject`,
    endpoint("identity", "transport.identity.read", ({ req, tx, s }) => {
      exact(req.query, []);
      return tx.identity(s, checkId(req.params.subject));
    }),
  );
  router.post(
    "/identity/assertions",
    endpoint("assertion", null, async ({ tx, s, auth }) => {
      await tx.session(s, auth);
      const identity = await tx.identity(s, auth.userId);
      if (!identity.active) fail(403, "identity_revoked");
      if (!sign) sign = signerFromEnvironment(env);
      return { assertion: sign("identity", { ...s, identity }) };
    }),
  );
  router.use((_req, res) =>
    res.status(404).json({ error: { code: "not_found", retryable: false } }),
  );
  router.use((_error, _req, res, _next) =>
    res
      .status(422)
      .json({ error: { code: "invalid_request", retryable: false } }),
  );
  return router;
}
function mountStopiq(app, options = {}) {
  if ((options.env ?? process.env).STOPIQ_ENABLED !== "true") return;
  app.use(PREFIX, createStopiqRouter(options));
}
module.exports = { PREFIX, createStopiqRouter, mountStopiq };
