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
  const signing = new Map();
  for (const purpose of ["identity", "outbox"]) {
    const prefix = `STOPIQ_${purpose.toUpperCase()}`;
    const kid = env[`${prefix}_KEY_ID`];
    const audience = env[`${prefix}_AUDIENCE`];
    const key = crypto.createPrivateKey(env[`${prefix}_PRIVATE_KEY`] ?? "");
    const notBefore = Number(env[`${prefix}_NOT_BEFORE`]);
    const notAfter = Number(env[`${prefix}_NOT_AFTER`]);
    const scopes = JSON.parse(env[`${prefix}_SCOPES`] ?? "[]");
    if (
      !id(kid) ||
      !/^stopiq:[a-z0-9-]+$/.test(audience ?? "") ||
      key.asymmetricKeyType !== "ed25519" ||
      !Number.isSafeInteger(notBefore) ||
      !Number.isSafeInteger(notAfter) ||
      notAfter <= notBefore ||
      !Array.isArray(scopes) ||
      !scopes.length
    )
      throw Error("Invalid purpose-specific StopIQ signing configuration");
    scopes.forEach((s) => scope(s.tenantId, s.branchId));
    const material = crypto
      .createPublicKey(key)
      .export({ type: "spki", format: "der" })
      .toString("base64");
    signing.set(purpose, {
      kid,
      audience,
      key,
      notBefore,
      notAfter,
      scopes,
      material,
    });
  }
  const identity = signing.get("identity"),
    outbox = signing.get("outbox");
  if (identity.kid === outbox.kid || identity.material === outbox.material)
    throw Error(
      "Identity and outbox must use distinct key IDs and Ed25519 key material",
    );
  return (kind, data, now = Math.floor(Date.now() / 1000)) => {
    const selected = signing.get(kind);
    if (
      !selected ||
      now < selected.notBefore ||
      now + 60 > selected.notAfter ||
      !selected.scopes.some(
        (s) => s.tenantId === data.tenantId && s.branchId === data.branchId,
      )
    )
      fail(503, "signer_unavailable");
    const header = Buffer.from(
      JSON.stringify({ alg: "EdDSA", typ: "JWT", kid: selected.kid }),
    ).toString("base64url");
    // `kind` is the signed purpose field in the existing B1 wire contract.
    const payload = Buffer.from(
      JSON.stringify({
        ...data,
        iss: "vidyanexus-erp",
        aud: selected.audience,
        kind,
        jti: crypto.randomUUID(),
        iat: now,
        exp: now + 60,
      }),
    ).toString("base64url");
    const input = `${header}.${payload}`;
    return `${input}.${crypto.sign(null, Buffer.from(input), selected.key).toString("base64url")}`;
  };
}
const MAX_RESPONSE_BYTES = 2_000_000;
function boundedJson(value) {
  const json = JSON.stringify(value);
  if (
    json === undefined ||
    Buffer.byteLength(json, "utf8") > MAX_RESPONSE_BYTES
  )
    fail(422, "response_too_large");
  return json;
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
  boundedJson,
  MAX_RESPONSE_BYTES,
  destination,
};
