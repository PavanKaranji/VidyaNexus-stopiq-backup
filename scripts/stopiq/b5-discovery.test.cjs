const test = require("node:test"),
  assert = require("node:assert/strict"),
  express = require("express");
const {
  mountDiscovery,
  keyFor,
} = require("../../server/neon-api/src/stopiq/discovery");
const { StopiqError } = require("../../server/neon-api/src/stopiq/core");
const S = { tenantId: "org-one", branchId: "north" },
  T = { tenantId: "org-two", branchId: "south" };
test("B5 discovery uses live memberships, hides IDs, rejects forged handles and client IDs", async (t) => {
  let active = true,
    audits = 0;
  const tx = {
    accessReady: async () => {},
    ensureReady: async () => {},
    session: async (s, a) => assert.equal(a.userId, "parent"),
    refreshIdentity: async (s) => ({ ...s, active, role: "parent" }),
    selectIdentity: async (s) => ({ ...s, active, role: "parent" }),
    audit: async () => audits++,
    rows: async (sql, args) =>
      sql.includes("FROM stopiq_transport_memberships")
        ? [
            { organization_id: S.tenantId, branch_id: S.branchId },
            { organization_id: T.tenantId, branch_id: T.branchId },
          ]
        : [{ school: "School " + args[0], branch: args[1], name: "Parent" }],
  };
  const app = express();
  app.use(express.json());
  mountDiscovery(app, {
    addressPolicy: require("../../server/neon-api/src/stopiq/ip").ipPolicy({}),
    store: { rate: async () => {}, transaction: async (f) => f(tx) },
    authenticate: (token) => {
      if (token !== "valid") throw Error();
      return { userId: "parent" };
    },
    signIdentity: (x) => JSON.stringify(x),
    login: async () => ({ accessToken: "valid", clientType: "mobile" }),
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  t.after(() => new Promise((r) => server.close(r)));
  const post = (path, body, token = "valid") =>
    fetch(`http://127.0.0.1:${server.address().port}/identity/${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + token,
      },
      body: JSON.stringify(body),
    });
  const choices = await (await post("options", {})).json();
  assert.equal(choices.scopes.length, 2);
  assert.equal(choices.scopes[0].branchName, "north");
  assert.ok(!("tenantId" in choices.scopes[0]));
  assert.equal(audits, 1);
  assert.equal((await post("assertions", {})).status, 403);
  for (const field of ["tenantId", "branchId", "role", "subject"]) {
    assert.equal((await post("assertions", { [field]: "forged" })).status, 422);
    assert.equal((await post("options", { [field]: "forged" })).status, 422);
    assert.equal(
      (
        await post("login", {
          email: "synthetic@test.invalid",
          password: "wrong",
          [field]: "forged",
        })
      ).status,
      422,
    );
  }
  assert.equal(
    (await post("assertions", { scopeKey: keyFor(S, "another-user") })).status,
    403,
  );
  const selected = JSON.parse(
    (
      await (
        await post("assertions", { scopeKey: choices.scopes[1].scopeKey })
      ).json()
    ).assertion,
  );
  assert.equal(selected.tenantId, T.tenantId);
  assert.equal(selected.identity.role, "parent");
  active = false;
  const denied = await post("options", {});
  assert.equal(denied.status, 403);
  assert.equal((await denied.json()).error.code, "identity_revoked");
  assert.equal((await post("options", {}, "invalid")).status, 401);
  tx.accessReady = async () => {
    throw new StopiqError(403, "access_disabled");
  };
  assert.equal(
    (await post("login", { email: "synthetic@test.invalid", password: "x" }))
      .status,
    403,
  );
});
