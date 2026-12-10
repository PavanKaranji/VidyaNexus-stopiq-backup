const {
  StopiqError,
  fail,
  scope,
  uuid,
  exact,
  hash,
  boundedJson,
} = require("./core");
const { limiterIp } = require("./ip");
function mountAccess(
  router,
  { store, authenticate, addressPolicy, signIdentity },
) {
  const root = "/tenants/:tenantId/branches/:branchId";
  function handler(operation, service, action) {
    return async (req, res) => {
      let s, principal;
      try {
        await store.rate(`ip:${hash(limiterIp(req, addressPolicy))}`, 6000);
        s = scope(req.params.tenantId, req.params.branchId);
        const bearer = /^Bearer ([^\s]{1,8192})$/.exec(
          req.headers.authorization ?? "",
        );
        if (!bearer) fail(401, "invalid_credential");
        let auth, key;
        if (service) {
          key = req.headers["x-stopiq-key-id"];
          if (
            typeof key !== "string" ||
            !/^[A-Za-z0-9_-]{1,64}$/.test(key) ||
            bearer[1].length < 32
          )
            fail(401, "invalid_credential");
          principal = await store.authorize(
            key,
            bearer[1],
            s,
            "transport.identity.read",
          );
        } else {
          try {
            auth = authenticate(bearer[1]);
          } catch {
            fail(401, "invalid_session");
          }
          if (!uuid(auth.userId) || !uuid(auth.sessionId))
            fail(401, "invalid_session");
          principal = auth.userId;
        }
        await store.rate(
          `${service ? "service" : "access"}:${principal}`,
          service ? 2000 : 30,
        );
        const json = await store.transaction(async (tx) => {
          await tx.ensureReady(s);
          await tx.accessReady();
          if (service)
            await tx.authorizeCredential(
              key,
              bearer[1],
              s,
              "transport.identity.read",
            );
          else await tx.branchAdmin(s, auth);
          const data = await action(tx, s, principal, req);
          const json = boundedJson(data);
          await tx.audit(s, principal, operation, "ok");
          return json;
        });
        res
          .set("Cache-Control", "no-store")
          .type("application/json")
          .send(json);
      } catch (e) {
        const error =
          e instanceof StopiqError
            ? e
            : new StopiqError(503, "dependency_unavailable");
        await store.audit(s, principal, operation, error.code).catch(() => {});
        res
          .status(error.status)
          .set("Cache-Control", "no-store")
          .json({
            error: {
              code: error.code,
              retryable: [429, 503].includes(error.status),
            },
          });
      }
    };
  }
  router.get(
    `${root}/access`,
    handler("access.list", false, (tx, s, _p, req) => {
      exact(req.query, ["after", "limit"]);
      const limit = Number(req.query.limit ?? 50);
      if (
        !Number.isInteger(limit) ||
        limit < 1 ||
        limit > 100 ||
        (req.query.after && !uuid(req.query.after))
      )
        fail(422, "invalid_pagination");
      return tx.accessList(s, req.query.after, limit);
    }),
  );
  router.post(
    `${root}/access/grants`,
    handler("access.grant", false, (tx, s, p, req) => {
      exact(req.body, ["subject", "role", "active"]);
      if (
        !uuid(req.body.subject) ||
        !["driver", "transport_admin"].includes(req.body.role) ||
        typeof req.body.active !== "boolean"
      )
        fail(422, "invalid_grant");
      return tx.accessGrant(
        s,
        p,
        req.body.subject,
        req.body.role,
        req.body.active,
      );
    }),
  );
  router.post(
    `${root}/access/drivers`,
    handler("access.driver", false, (tx, s, p, req) => {
      exact(req.body, ["name", "phone"]);
      if (
        typeof req.body.name !== "string" ||
        !req.body.name.trim() ||
        req.body.name.length > 120 ||
        typeof req.body.phone !== "string" ||
        !/^\+[1-9][0-9]{7,14}$/.test(req.body.phone)
      )
        fail(422, "invalid_driver");
      return tx.registerDriver(s, p, req.body.name.trim(), req.body.phone);
    }),
  );
  router.post(
    `${root}/identity/driver-option`,
    handler("driver.option", true, async (tx, s, _p, req) => {
      exact(req.body, ["phone"]);
      if (
        typeof req.body.phone !== "string" ||
        !/^\+[1-9][0-9]{7,14}$/.test(req.body.phone)
      )
        fail(422, "invalid_phone");
      const identity = await tx.phoneIdentity(s, req.body.phone);
      const { names, keyFor } = require("./discovery");
      return {
        ...s,
        scopeKey: keyFor(s, identity.subject),
        ...(await names(tx, s, identity.subject)),
        roles: ["driver"],
      };
    }),
  );
  router.post(
    `${root}/identity/driver-assertions`,
    handler("driver.assertion", true, async (tx, s, _p, req) => {
      exact(req.body, ["phone"]);
      if (
        typeof req.body.phone !== "string" ||
        !/^\+[1-9][0-9]{7,14}$/.test(req.body.phone)
      )
        fail(422, "invalid_phone");
      return {
        assertion: signIdentity({
          ...s,
          identity: await tx.phoneIdentity(s, req.body.phone),
        }),
      };
    }),
  );
}
module.exports = { mountAccess };
