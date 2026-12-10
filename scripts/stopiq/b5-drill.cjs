const assert = require("node:assert/strict");
const { PREFIX } = require("../../server/neon-api/src/stopiq/routes");
const { keyFor } = require("../../server/neon-api/src/stopiq/discovery");
module.exports = async ({
  t,
  c,
  store,
  S,
  OTHER,
  principal,
  origin,
  token,
  secret,
  signing,
}) => {
  await t.test(
    "B5 real PostgreSQL: credential login, named scopes, forged IDs, revocation and gateway parity",
    async () => {
      const post = async (path, body, bearer = token) =>
        fetch(origin + PREFIX + path, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: "Bearer " + bearer,
          },
          body: JSON.stringify(body),
        });
      const pass = "Synthetic-B5-Only-123!";
      const passwordHash =
        await require("../../server/neon-api/src/passwords").hashPassword(pass);
      await c.query("UPDATE users SET password_hash=$2 WHERE id=$1", [
        principal,
        passwordHash,
      ]);
      await store.transaction((tx) =>
        tx.accessGrant(S, principal, principal, "transport_admin", true),
      );
      const email = (
        await c.query("SELECT email FROM users WHERE id=$1", [principal])
      ).rows[0].email;
      const login = await post("/identity/login", { email, password: pass });
      assert.equal(login.status, 200, await login.clone().text());
      const logged = await login.json();
      assert.equal(logged.clientType, "web");
      assert.ok(logged.accessToken);
      const wrong = await post("/identity/login", {
        email,
        password: "incorrect",
      });
      assert.equal(wrong.status, 401);
      assert.equal((await wrong.json()).error.code, "invalid_credentials");
      const response = await post("/identity/options", {}, logged.accessToken);
      assert.equal(response.status, 200, await response.clone().text());
      const options = await response.json();
      assert.equal(options.scopes.length, 1);
      const chosen = options.scopes[0];
      assert.equal(chosen.schoolName, "Synthetic organization");
      assert.equal(chosen.branchName, "Synthetic branch");
      assert.equal(chosen.displayName, "Synthetic user");
      assert.deepEqual(chosen.roles, ["transport_admin"]);
      assert.ok(!("tenantId" in chosen));
      for (const body of [
        { tenantId: OTHER.tenantId },
        { branchId: OTHER.branchId },
        { role: "driver" },
        { scopeKey: chosen.scopeKey, tenantId: S.tenantId },
      ])
        assert.equal((await post("/identity/assertions", body)).status, 422);
      assert.equal(
        (
          await post("/identity/assertions", {
            scopeKey: keyFor(OTHER, principal),
          })
        ).status,
        403,
      );
      const a = await post("/identity/assertions", {
        scopeKey: chosen.scopeKey,
      });
      assert.equal(a.status, 200, await a.clone().text());
      const root = require("node:path").resolve(
        __dirname,
        "../../../StopIq/functions/lib/erp",
      );
      const { verifyEnvelope } = require(root + "/signed");
      const { exchangeDerivedAssertion } = require(root + "/endpoints");
      const assertion = (await a.json()).assertion;
      const signed = verifyEnvelope(
        assertion,
        "identity",
        signing.publicKeys,
        "stopiq:demo-stopiq",
      );
      assert.equal(signed.tenantId, S.tenantId);
      assert.equal(signed.identity.role, "transport_admin");
      let derived;
      await exchangeDerivedAssertion(
        {
          keys: signing.publicKeys,
          audience: "stopiq:demo-stopiq",
          exchange: async (_, scope) => {
            derived = scope;
          },
        },
        assertion,
      );
      assert.deepEqual(derived, S);
      const { HttpErpGateway } = require(root + "/http");
      const gateway = new HttpErpGateway({
        baseUrl: origin,
        credentialId: "synthetic",
        serviceCredential: secret,
        scopes: [S],
        attempts: 1,
      });
      assert.equal((await gateway.getBranch(S)).branchId, S.branchId);
      const option = await gateway.driverOption(S, "+15555550123");
      assert.equal(option.branchName, "Synthetic branch");
      assert.deepEqual(option.roles, ["driver"]);
      assert.equal(option.tenantId, S.tenantId);
      await assert.rejects(gateway.driverOption(OTHER, "+15555550123"));
      await assert.rejects(
        gateway.driverOption(S, "+15555559999"),
        (e) => e.code === "driver_not_registered",
      );
      // Force a newer revision in another scope; selecting this valid scope advances, never rewinds.
      await c.query(
        "UPDATE stopiq_identity_counters SET revision=revision+10 WHERE subject=$1",
        [principal],
      );
      const advanced = await store.transaction((tx) =>
        tx.selectIdentity(S, principal),
      );
      assert.ok(advanced.revision > signed.identity.revision + 10);
      assert.equal(
        (await store.transaction((tx) => tx.identity(S, principal))).revision,
        advanced.revision,
      );
      await store.transaction((tx) =>
        tx.accessGrant(S, principal, principal, "transport_admin", false),
      );
      const revoked = await post("/identity/options", {});
      assert.equal(revoked.status, 403);
      assert.equal((await revoked.json()).error.code, "identity_revoked");
      await store.transaction((tx) =>
        tx.accessGrant(S, principal, principal, "transport_admin", true),
      );
    },
  );
};
