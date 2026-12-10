// Transport-only credential preflight. The existing ERP AuthService is unchanged.
const { AuthService } = require("../auth_service");
const { verifyPassword } = require("../passwords");
const { fail } = require("./core");
// Public dummy verifier, not a credential: same Argon2id cost as ERP passwords.
const DUMMY_HASH =
  "$argon2id$v=19$m=19456,t=2,p=1$" +
  Buffer.alloc(16).toString("base64").replace(/=/g, "") +
  "$" +
  Buffer.alloc(32).toString("base64").replace(/=/g, "");
async function transportLogin(store, credentials, meta, options = {}) {
  const service = new AuthService(store, options.config);
  const email = credentials.email.trim().toLowerCase();
  await service.assertNotRateLimited(email, meta.ipAddress);
  const user = await store.findUserByEmail(email);
  const hash = user?.password_hash;
  // Missing/unset passwords still incur the real password KDF before denial.
  const ok = await (options.verifyPassword ?? verifyPassword)(
    hash || DUMMY_HASH,
    credentials.password,
  );
  if (!user || !user.is_active || !hash || !ok) {
    if (
      user?.is_active &&
      !(new Date(user.locked_until).getTime() > Date.now())
    ) {
      await store.recordFailedPassword(user.id, {
        lock:
          Number(user.failed_login_count ?? 0) + 1 >=
          service.config.accountLockFailures,
        lockMinutes: service.config.accountLockMinutes,
      });
    }
    await store.recordLoginAttempt({
      email,
      ipAddress: meta.ipAddress,
      success: false,
      reason: "invalid_credentials",
    });
    fail(401, "invalid_credentials");
  }
  // Only password-proven users reach existing tenant, lock, role and channel guards.
  // Re-read/re-verify inside AuthService so changes during preflight cannot bypass them.
  const clientType = ["parent", "teacher"].includes(user.role)
    ? "mobile"
    : "web";
  return {
    ...(await service.login(credentials, { ...meta, clientType })),
    clientType,
  };
}
module.exports = { transportLogin, DUMMY_HASH };
