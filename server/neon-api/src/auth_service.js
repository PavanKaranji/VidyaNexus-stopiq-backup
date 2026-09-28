const crypto = require('crypto');
const {ApiError} = require('./errors');
const {authConfig, hmacToken, randomToken} = require('./auth_config');
const {assertPasswordComplexity, hashPassword, verifyPassword} = require('./passwords');
const {isPlatformRole, normalizeRole} = require('./caller_context');
const {passwordEmailSender} = require('./password_email');

const ALLOWED_USER_ROLES = new Set([
  'platform_admin',
  'super_admin',
  'administrator',
  'principal',
  'accountant',
  'teacher',
  'parent',
  'maintenance',
  'lab_instructor',
  'librarian',
]);

const MOBILE_LOGIN_ROLES = new Set([
  'teacher',
  'principal',
  'parent',
]);

const WEB_BLOCKED_LOGIN_ROLES = new Set([
  'teacher',
  'parent',
]);

function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    organizationId: user.organization_id ?? null,
    branchId: user.branch_id ?? null,
    requiresPasswordSetup: Boolean(user.requires_password_setup),
    passwordResetRequired: Boolean(user.password_reset_required),
  };
}

function normalizeEmail(email) {
  const value = String(email ?? '').trim().toLowerCase();
  if (!value || !value.includes('@')) {
    throw new ApiError('invalid-argument', 'A valid email is required.');
  }
  return value;
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60 * 1000);
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}

function assertTenantActive(user) {
  if (!user || isPlatformRole(user.role)) return;
  if (user.organization_is_active === false) {
    throw new ApiError('permission-denied', 'This organization is inactive.');
  }
  if (user.branch_is_active === false) {
    throw new ApiError('permission-denied', 'This branch is inactive.');
  }
}

function normalizedClientType(meta = {}) {
  const value = String(meta.clientType ?? 'web').trim().toLowerCase();
  if (value !== 'web' && value !== 'mobile') {
    throw new ApiError('invalid-argument', 'X-Vidya-Client must be web or mobile.');
  }
  return value;
}

function assertKnownRole(user) {
  const role = normalizeRole(user?.role);
  if (!ALLOWED_USER_ROLES.has(role)) {
    throw new ApiError('permission-denied', 'This user role is no longer supported.');
  }
}

function assertClientMayAuthenticate(user, meta = {}) {
  const clientType = normalizedClientType(meta);
  const role = normalizeRole(user?.role);
  if (clientType === 'web' && WEB_BLOCKED_LOGIN_ROLES.has(role)) {
    throw new ApiError('permission-denied', 'This role is not allowed to sign in from the web app.');
  }
  if (clientType === 'mobile' && !MOBILE_LOGIN_ROLES.has(role)) {
    throw new ApiError('permission-denied', 'This role is not allowed to sign in from the mobile app.');
  }
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64url');
}

function base64UrlJson(input) {
  return base64UrlEncode(JSON.stringify(input));
}

function parseBase64UrlJson(input) {
  try {
    return JSON.parse(Buffer.from(input, 'base64url').toString('utf8'));
  } catch {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }
}

function signJwt(payload, secret) {
  const header = {alg: 'HS256', typ: 'JWT'};
  const encodedHeader = base64UrlJson(header);
  const encodedPayload = base64UrlJson(payload);
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = crypto
    .createHmac('sha256', secret)
    .update(signingInput)
    .digest('base64url');
  return `${signingInput}.${signature}`;
}

function verifyJwt(token, secret) {
  const parts = String(token ?? '').split('.');
  if (parts.length !== 3) {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }
  const [encodedHeader, encodedPayload, signature] = parts;
  const header = parseBase64UrlJson(encodedHeader);
  if (header.alg !== 'HS256' || header.typ !== 'JWT') {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signingInput)
    .digest('base64url');
  const expectedBytes = Buffer.from(expected);
  const signatureBytes = Buffer.from(signature);
  if (
    expectedBytes.length !== signatureBytes.length ||
    !crypto.timingSafeEqual(expectedBytes, signatureBytes)
  ) {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }

  const payload = parseBase64UrlJson(encodedPayload);
  const now = Math.floor(Date.now() / 1000);
  if (payload.iss !== 'vidya-nexus-api' || payload.aud !== 'vidya-nexus') {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }
  const exp = Number(payload.exp);
  const iat = Number(payload.iat);
  if (
    !payload.sub ||
    !payload.sid ||
    !Number.isFinite(exp) ||
    !Number.isFinite(iat) ||
    exp <= now ||
    iat > now + 60 ||
    exp <= iat
  ) {
    throw new ApiError('unauthenticated', 'Invalid or expired access token.');
  }
  return payload;
}

class AuthService {
  constructor(store, config = authConfig(), options = {}) {
    this.store = store;
    this.config = config;
    this.sendPasswordEmail = options.sendPasswordEmail;
  }

  signAccessToken(user, sessionId) {
    const now = Math.floor(Date.now() / 1000);
    return signJwt({
      sub: user.id,
      sid: sessionId,
      iss: 'vidya-nexus-api',
      aud: 'vidya-nexus',
      iat: now,
      exp: now + Number(this.config.accessTokenTtlSeconds),
    }, this.config.jwtAccessSecret);
  }

  verifyAccessToken(token) {
    const payload = verifyJwt(token, this.config.jwtAccessSecret);
    return {
      userId: payload.sub,
      sessionId: payload.sid,
    };
  }

  async assertNotRateLimited(email, ipAddress) {
    const counts = await this.store.countRecentFailedLogins({
      email,
      ipAddress,
      windowMinutes: this.config.loginWindowMinutes,
    });
    if (Number(counts.email_failures ?? 0) >= this.config.loginEmailFailureLimit) {
      throw new ApiError('resource-exhausted', 'Too many failed login attempts for this email.', 429);
    }
    if (Number(counts.ip_failures ?? 0) >= this.config.loginIpFailureLimit) {
      throw new ApiError('resource-exhausted', 'Too many failed login attempts from this network.', 429);
    }
  }

  async issueTokenPair(user, meta = {}) {
    const refreshToken = randomToken(48);
    const refreshTokenHash = hmacToken(refreshToken, this.config.refreshTokenPepper);
    const session = await this.store.createSession({
      userId: user.id,
      refreshTokenHash,
      expiresAt: addDays(new Date(), this.config.refreshTokenTtlDays).toISOString(),
      userAgent: meta.userAgent,
      ipAddress: meta.ipAddress,
    });
    return {
      accessToken: this.signAccessToken(user, session.id),
      refreshToken,
      expiresIn: this.config.accessTokenTtlSeconds,
      user: publicUser(user),
    };
  }

  async login({email, password}, meta = {}) {
    const normalizedEmail = normalizeEmail(email);
    await this.assertNotRateLimited(normalizedEmail, meta.ipAddress);

    const user = await this.store.findUserByEmail(normalizedEmail);
    if (!user || !user.is_active) {
      await this.store.recordLoginAttempt({email: normalizedEmail, ipAddress: meta.ipAddress, success: false, reason: 'unknown_user'});
      throw new ApiError('unauthenticated', 'Invalid email or password.');
    }
    assertKnownRole(user);
    assertTenantActive(user);

    if (user.locked_until && new Date(user.locked_until).getTime() > Date.now()) {
      await this.store.recordLoginAttempt({email: normalizedEmail, ipAddress: meta.ipAddress, success: false, reason: 'locked'});
      throw new ApiError('permission-denied', 'Account is temporarily locked.');
    }

    const ok = await verifyPassword(user.password_hash, password);
    if (!ok) {
      const nextFailures = Number(user.failed_login_count ?? 0) + 1;
      await this.store.recordFailedPassword(user.id, {
        lock: nextFailures >= this.config.accountLockFailures,
        lockMinutes: this.config.accountLockMinutes,
      });
      await this.store.recordLoginAttempt({email: normalizedEmail, ipAddress: meta.ipAddress, success: false, reason: 'bad_password'});
      throw new ApiError('unauthenticated', 'Invalid email or password.');
    }

    assertClientMayAuthenticate(user, meta);
    await this.store.recordSuccessfulLogin(user.id);
    await this.store.recordLoginAttempt({email: normalizedEmail, ipAddress: meta.ipAddress, success: true, reason: 'login'});
    return this.issueTokenPair(user, meta);
  }

  async refresh(refreshToken, meta = {}) {
    const tokenHash = hmacToken(refreshToken, this.config.refreshTokenPepper);
    const session = await this.store.findSessionByRefreshHash(tokenHash);
    if (!session) {
      throw new ApiError('unauthenticated', 'Invalid refresh token.');
    }

    if (session.rotated_at) {
      await this.store.revokeAllSessionsForUser(session.user_id, 'refresh_token_reuse');
      throw new ApiError('permission-denied', 'Refresh token reuse detected; all sessions were revoked.');
    }

    if (session.revoked_at || new Date(session.expires_at).getTime() <= Date.now()) {
      throw new ApiError('unauthenticated', 'Refresh token is expired or revoked.');
    }

    const user = await this.store.findUserById(session.user_id);
    if (!user || !user.is_active) {
      await this.store.revokeAllSessionsForUser(session.user_id, 'inactive_user');
      throw new ApiError('permission-denied', 'User is inactive.');
    }
    assertKnownRole(user);
    assertTenantActive(user);
    assertClientMayAuthenticate(user, meta);

    const nextRefreshToken = randomToken(48);
    const nextRefreshHash = hmacToken(nextRefreshToken, this.config.refreshTokenPepper);
    const nextSessionId = crypto.randomUUID();
    const nextSession = await this.store.rotateSession({
      oldSessionId: session.id,
      newSessionId: nextSessionId,
      userId: user.id,
      refreshTokenHash: nextRefreshHash,
      expiresAt: addDays(new Date(), this.config.refreshTokenTtlDays).toISOString(),
      userAgent: meta.userAgent,
      ipAddress: meta.ipAddress,
    });
    if (nextSession?.reuseDetected) {
      await this.store.revokeAllSessionsForUser(session.user_id, 'refresh_token_reuse');
      throw new ApiError('permission-denied', 'Refresh token reuse detected; all sessions were revoked.');
    }
    if (nextSession?.inactive) {
      throw new ApiError('unauthenticated', 'Refresh token is expired or revoked.');
    }

    return {
      accessToken: this.signAccessToken(user, nextSession.id),
      refreshToken: nextRefreshToken,
      expiresIn: this.config.accessTokenTtlSeconds,
      user: publicUser(user),
    };
  }

  async logout(refreshToken) {
    if (!refreshToken) return {ok: true};
    const tokenHash = hmacToken(refreshToken, this.config.refreshTokenPepper);
    const session = await this.store.findSessionByRefreshHash(tokenHash);
    if (session) await this.store.revokeSession(session.id, 'logout');
    return {ok: true};
  }

  async me(userId) {
    const user = await this.store.findUserById(userId);
    if (!user || !user.is_active) {
      throw new ApiError('permission-denied', 'User is inactive.');
    }
    assertKnownRole(user);
    assertTenantActive(user);
    return {user: publicUser(user)};
  }

  async requestPasswordReset({email, purpose = 'reset'}, meta = {}, invitation = null) {
    const normalizedEmail = normalizeEmail(email);
    if (!['setup', 'reset'].includes(purpose)) throw new ApiError('invalid-argument', 'Invalid password link purpose.');
    const sendEmail = this.sendPasswordEmail ?? passwordEmailSender();
    // Reserve before user lookup; known and unknown addresses share the same rate limit.
    await this.store.reservePasswordEmailRequest({email: normalizedEmail, ipAddress: meta.ipAddress});
    const user = await this.store.findUserByEmail(normalizedEmail);
    if (!user || !user.is_active) {
      if (invitation) throw new ApiError('permission-denied', 'This pending account is no longer available.');
      return {ok: true};
    }
    if (purpose === 'setup' && (user.password_hash || user.password_set_at)) {
      if (invitation) throw new ApiError('permission-denied', 'This account has already set a password. Use Forgot password.');
      return {ok: true};
    }
    const token = randomToken(48);
    const tokenHash = hmacToken(token, this.config.passwordResetTokenPepper);
    const record = await this.store.createPasswordResetToken({
      userId: user.id,
      tokenHash,
      purpose,
      expiresAt: addMinutes(new Date(), purpose === 'setup' ? (this.config.passwordSetupTtlHours ?? 72) * 60 : this.config.passwordResetTtlMinutes).toISOString(),
      ipAddress: meta.ipAddress,
      invitation,
    });
    if (sendEmail) {
      try {
        await sendEmail({email: user.email, token, purpose, expiresAt: record.expires_at, requestId: record.id});
      } catch (error) {
        await this.store.invalidatePasswordResetToken(record.id);
        throw error;
      }
      return {ok: true};
    }
    return {
      ok: true,
      resetToken: process.env.NODE_ENV === 'production' ? undefined : token,
      expiresAt: record.expires_at,
    };
  }

  async confirmPasswordReset({token, newPassword, purpose = 'reset'}) {
    assertPasswordComplexity(newPassword);
    const tokenHash = hmacToken(token, this.config.passwordResetTokenPepper);
    const record = await this.store.consumePasswordResetToken({tokenHash, purpose}, async (userId) => {
      const passwordHash = await hashPassword(newPassword);
      await this.store.setUserPassword({userId, passwordHash});
      await this.store.revokeAllSessionsForUser(userId, 'password_changed');
    });
    if (!record) {
      throw new ApiError('invalid-argument', 'Password reset token is invalid, expired, or already used.');
    }
    return {ok: true};
  }

  async setupPassword({token, newPassword}) {
    return this.confirmPasswordReset({token, newPassword, purpose: 'setup'});
  }
}

module.exports = {
  AuthService,
  publicUser,
};
