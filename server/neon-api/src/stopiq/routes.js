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
  boundedJson,
  signerFromEnvironment,
} = require("./core");
const { ipPolicy, limiterIp } = require("./ip");
const PREFIX = "/api/integrations/stopiq/v1";
function createStopiqRouter(options = {}) {
  const router = express.Router();
  const store = options.store ?? new PgStopiqStore(require("../db").withClient);
  const env = options.env ?? process.env;
  let sign = options.sign;
  const addressPolicy = ipPolicy(env);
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
        await store.rate(`ip:${hash(limiterIp(req, addressPolicy))}`, 6000);
        s = scope(
          req.params.tenantId ?? req.body?.tenantId,
          req.params.branchId ?? req.body?.branchId,
        );
        const match = /^Bearer ([^\s]{1,8192})$/.exec(
          req.headers.authorization ?? "",
        );
        if (!match) fail(401, "invalid_credential");
        let auth, credential;
        if (capability) {
          const key = req.headers["x-stopiq-key-id"];
          if (
            typeof key !== "string" ||
            !/^[A-Za-z0-9_-]{1,64}$/.test(key) ||
            match[1].length < 32
          )
            fail(401, "invalid_credential");
          credential = { key, secret: match[1] };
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
        const json = await store.transaction(async (tx) => {
          if (operation === "assign") {
            const currentPrincipal = await tx.authorizeCredential(
              credential.key,
              credential.secret,
              s,
              capability,
            );
            if (currentPrincipal !== principal) fail(401, "credential_changed");
          }
          await tx.ensureReady(s);
          const branch = ["identity", "assertion"].includes(operation)
            ? undefined
            : await tx.branch(s);
          const result = await action({ req, tx, s, branch, principal, auth });
          const json = boundedJson(result); // Reject oversize results before committing writes/audit.
          if (operation === "assign")
            await tx.audit(s, principal, operation, "ok");
          return json;
        });
        if (operation !== "assign")
          await store.audit(s, principal, operation, "ok");
        res
          .set("Cache-Control", "no-store")
          .type("application/json")
          .send(json);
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
  if (env.STOPIQ_ACCESS_ENABLED === "true") {
    require("./discovery").mountDiscovery(router, {
      store,
      authenticate,
      addressPolicy,
      login: options.transportLogin,
      signIdentity: (data) => {
        if (!sign) sign = signerFromEnvironment(env);
        return sign("identity", data);
      },
    });
  } else {
    router.post(
      "/identity/assertions",
      endpoint("assertion", null, async ({ tx, s, auth }) => {
        await tx.session(s, auth);
        const identity = await tx.refreshIdentity(s, auth.userId);
        if (!identity.active) fail(403, "identity_revoked");
        if (env.STOPIQ_ACCESS_ENABLED === "true" && identity.role === "driver")
          fail(403, "phone_auth_required");
        if (!sign) sign = signerFromEnvironment(env);
        return { assertion: sign("identity", { ...s, identity }) };
      }),
    );
  }

  if (env.STOPIQ_ACCESS_ENABLED === "true") {
    require("./access").mountAccess(router, {
      store,
      env,
      authenticate,
      addressPolicy,
      signIdentity: (data) => {
        if (!sign) sign = signerFromEnvironment(env);
        return sign("identity", data);
      },
    });
  }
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
