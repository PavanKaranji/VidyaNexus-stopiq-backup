const crypto = require('crypto');

function secret(name, fallback = null) {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`${name} is required.`);
  return value;
}

function authConfig() {
  const passwordSetupTtlHours = Number(process.env.PASSWORD_SETUP_TTL_HOURS ?? 72);
  if (!Number.isFinite(passwordSetupTtlHours) || passwordSetupTtlHours <= 0) throw new Error('PASSWORD_SETUP_TTL_HOURS must be positive.');
  return {
    jwtAccessSecret: secret('JWT_ACCESS_SECRET', process.env.NODE_ENV === 'test' ? 'test-access-secret-minimum-32-bytes' : null),
    refreshTokenPepper: secret('REFRESH_TOKEN_PEPPER', process.env.NODE_ENV === 'test' ? 'test-refresh-pepper-minimum-32-bytes' : null),
    passwordResetTokenPepper: secret('PASSWORD_RESET_TOKEN_PEPPER', process.env.NODE_ENV === 'test' ? 'test-reset-pepper-minimum-32-bytes' : null),
    accessTokenTtlSeconds: Number(process.env.ACCESS_TOKEN_TTL_SECONDS ?? 15 * 60),
    refreshTokenTtlDays: Number(process.env.REFRESH_TOKEN_TTL_DAYS ?? 30),
    loginWindowMinutes: Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MINUTES ?? 15),
    loginEmailFailureLimit: Number(process.env.LOGIN_EMAIL_FAILURE_LIMIT ?? 5),
    loginIpFailureLimit: Number(process.env.LOGIN_IP_FAILURE_LIMIT ?? 20),
    accountLockFailures: Number(process.env.LOGIN_ACCOUNT_LOCK_FAILURES ?? 10),
    accountLockMinutes: Number(process.env.LOGIN_ACCOUNT_LOCK_MINUTES ?? 15),
    passwordResetTtlMinutes: Number(process.env.PASSWORD_RESET_TTL_MINUTES ?? 30),
    passwordSetupTtlHours,
  };
}

function randomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('base64url');
}

function hmacToken(token, pepper) {
  return crypto.createHmac('sha256', pepper).update(String(token)).digest('hex');
}

module.exports = {
  authConfig,
  hmacToken,
  randomToken,
};
