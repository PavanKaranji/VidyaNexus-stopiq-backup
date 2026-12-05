const crypto = require("node:crypto");
class StopiqError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}
const fail = (status, code) => {
  throw new StopiqError(status, code);
};
const uuid = (value) =>
  typeof value === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
const id = (value) =>
  typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value);
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");
function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object")
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`)
      .join(",")}}`;
  return JSON.stringify(value);
}
function exact(value, keys) {
  if (
    !value ||
    Array.isArray(value) ||
    typeof value !== "object" ||
    Object.keys(value).some((k) => !keys.includes(k))
  )
    fail(422, "invalid_request");
}
function scope(tenantId, branchId) {
  if (!uuid(tenantId) || !uuid(branchId)) fail(422, "invalid_scope");
  return { tenantId: tenantId.toLowerCase(), branchId: branchId.toLowerCase() };
}
function signerFromEnvironment(env = process.env) {
  const kid = env.STOPIQ_SIGNING_KEY_ID;
  const audience = env.STOPIQ_ASSERTION_AUDIENCE;
  const key = crypto.createPrivateKey(env.STOPIQ_SIGNING_PRIVATE_KEY ?? "");
  const notBefore = Number(env.STOPIQ_SIGNING_NOT_BEFORE);
  const notAfter = Number(env.STOPIQ_SIGNING_NOT_AFTER);
  if (
    !id(kid) ||
    !/^stopiq:[a-z0-9-]+$/.test(audience ?? "") ||
    key.asymmetricKeyType !== "ed25519" ||
    !Number.isSafeInteger(notBefore) ||
    !Number.isSafeInteger(notAfter) ||
    notAfter <= notBefore
  )
    throw Error("Invalid StopIQ signing configuration");
  const scopes = JSON.parse(env.STOPIQ_SIGNING_SCOPES ?? "[]");
  if (!scopes.length) throw Error("Signing scopes required");
  scopes.forEach((s) => scope(s.tenantId, s.branchId));
  return (kind, data, now = Math.floor(Date.now() / 1000)) => {
    if (
      !["identity", "outbox"].includes(kind) ||
      now < notBefore ||
      now + 60 > notAfter ||
      !scopes.some(
        (s) => s.tenantId === data.tenantId && s.branchId === data.branchId,
      )
    )
      fail(503, "signer_unavailable");
    const header = Buffer.from(
      JSON.stringify({ alg: "EdDSA", typ: "JWT", kid }),
    ).toString("base64url");
    const payload = Buffer.from(
      JSON.stringify({
        ...data,
        iss: "vidyanexus-erp",
        aud: audience,
        kind,
        jti: crypto.randomUUID(),
        iat: now,
        exp: now + 60,
      }),
    ).toString("base64url");
    const input = `${header}.${payload}`;
    return `${input}.${crypto.sign(null, Buffer.from(input), key).toString("base64url")}`;
  };
}
function destination(value) {
  const url = new URL(value);
  if (
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    !(
      url.protocol === "https:" ||
      (url.protocol === "http:" &&
        ["127.0.0.1", "[::1]", "localhost"].includes(url.hostname))
    )
  )
    throw Error("Invalid StopIQ receiver URL");
  return url;
}
module.exports = {
  StopiqError,
  fail,
  uuid,
  id,
  hash,
  canonical,
  exact,
  scope,
  signerFromEnvironment,
  destination,
};
