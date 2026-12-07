const express = require("express");
const { MemoryStore, keys, S, parent, sessionId } = require("./fixtures.cjs");
const {
  mountStopiq,
  PREFIX,
} = require("../../server/neon-api/src/stopiq/routes");
const { AuthService } = require("../../server/neon-api/src/auth_service");
async function fixture(t, { flag = "true", count = 2, env = {} } = {}) {
  const store = new MemoryStore(count),
    signing = keys(),
    app = express();
  mountStopiq(app, {
    env: { STOPIQ_ENABLED: flag, ...env },
    store,
    sign: signing.sign,
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  t.after(() => new Promise((r) => server.close(r)));
  const base = `http://127.0.0.1:${server.address().port}`;
  const path = (s) => `${PREFIX}/tenants/${s.tenantId}/branches/${s.branchId}`;
  const call = async (
    suffix,
    { s = S, method = "GET", body, headers = {} } = {},
  ) =>
    fetch(base + path(s) + suffix, {
      method,
      headers: {
        Authorization: `Bearer ${store.secret}`,
        "X-StopIQ-Key-Id": store.key,
        "content-type": "application/json",
        ...headers,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  const auth = new AuthService({});
  const token = auth.signAccessToken({ id: parent }, sessionId);
  const assertion = (body = S, bearer = token) =>
    fetch(base + PREFIX + "/identity/assertions", {
      method: "POST",
      headers: {
        authorization: `Bearer ${bearer}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    });
  return { store, signing, base, path, call, assertion };
}
module.exports = { fixture };
