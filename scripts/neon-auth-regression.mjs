import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

process.env.NODE_ENV = 'test';

const require = createRequire(import.meta.url);
const {AuthService} = require('../server/neon-api/src/auth_service');
const {hashPassword} = require('../server/neon-api/src/passwords');
const {ApiError} = require('../server/neon-api/src/errors');
const {hmacToken} = require('../server/neon-api/src/auth_config');

const config = {
  jwtAccessSecret: 'test-access-secret-minimum-32-bytes',
  refreshTokenPepper: 'test-refresh-pepper-minimum-32-bytes',
  passwordResetTokenPepper: 'test-reset-pepper-minimum-32-bytes',
  accessTokenTtlSeconds: 900,
  refreshTokenTtlDays: 30,
  loginWindowMinutes: 15,
  loginEmailFailureLimit: 5,
  loginIpFailureLimit: 20,
  accountLockFailures: 2,
  accountLockMinutes: 15,
  passwordResetTtlMinutes: 30,
};

class MemoryAuthStore {
  constructor() {
    this.users = new Map();
    this.sessions = [];
    this.loginAttempts = [];
    this.resetTokens = [];
    this.nextSession = 1;
    this.nextReset = 1;
    this.emailRequests = [];
  }

  addUser(user) {
    this.users.set(user.id, {
      failed_login_count: 0,
      locked_until: null,
      is_active: true,
      organization_is_active: true,
      branch_is_active: true,
      requires_password_setup: false,
      password_reset_required: false,
      ...user,
    });
  }

  async findUserByEmail(email) {
    return [...this.users.values()].find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null;
  }

  async findUserById(userId) {
    return this.users.get(userId) ?? null;
  }

  async countRecentFailedLogins({email, ipAddress}) {
    return {
      email_failures: this.loginAttempts.filter((attempt) => !attempt.success && attempt.email.toLowerCase() === email.toLowerCase()).length,
      ip_failures: this.loginAttempts.filter((attempt) => !attempt.success && ipAddress && attempt.ipAddress === ipAddress).length,
    };
  }

  async recordLoginAttempt(attempt) {
    this.loginAttempts.push(attempt);
  }

  async recordFailedPassword(userId, {lock, lockMinutes}) {
    const user = this.users.get(userId);
    user.failed_login_count += 1;
    if (lock) user.locked_until = new Date(Date.now() + lockMinutes * 60 * 1000).toISOString();
    return {failed_login_count: user.failed_login_count, locked_until: user.locked_until};
  }

  async recordSuccessfulLogin(userId) {
    const user = this.users.get(userId);
    user.failed_login_count = 0;
    user.locked_until = null;
    user.last_login_at = new Date().toISOString();
  }

  async createSession({userId, refreshTokenHash, expiresAt, userAgent, ipAddress}) {
    const row = {
      id: `00000000-0000-4000-8000-${String(this.nextSession++).padStart(12, '0')}`,
      user_id: userId,
      refresh_token_hash: refreshTokenHash,
      expires_at: expiresAt,
      revoked_at: null,
      revoked_reason: null,
      rotated_at: null,
      superseded_by: null,
      userAgent,
      ipAddress,
    };
    this.sessions.push(row);
    return row;
  }

  async findSessionByRefreshHash(refreshTokenHash) {
    return this.sessions.find((session) => session.refresh_token_hash === refreshTokenHash) ?? null;
  }

  async rotateSession({oldSessionId, newSessionId, userId, refreshTokenHash, expiresAt, userAgent, ipAddress}) {
    const row = {
      id: newSessionId,
      user_id: userId,
      refresh_token_hash: refreshTokenHash,
      expires_at: expiresAt,
      revoked_at: null,
      revoked_reason: null,
      rotated_at: null,
      superseded_by: null,
      userAgent,
      ipAddress,
    };
    this.sessions.push(row);
    const old = this.sessions.find((session) => session.id === oldSessionId);
    old.rotated_at = new Date().toISOString();
    old.superseded_by = newSessionId;
    return row;
  }

  async revokeSession(sessionId, reason = 'logout') {
    const row = this.sessions.find((session) => session.id === sessionId);
    if (row && !row.revoked_at) {
      row.revoked_at = new Date().toISOString();
      row.revoked_reason = reason;
    }
  }

  async revokeAllSessionsForUser(userId, reason) {
    for (const session of this.sessions.filter((row) => row.user_id === userId && !row.revoked_at)) {
      session.revoked_at = new Date().toISOString();
      session.revoked_reason = reason;
    }
  }

  async reservePasswordEmailRequest({email, ipAddress}) {
    if (this.emailRequests.filter(r => r.email === email).length >= 5 ||
        (ipAddress && this.emailRequests.filter(r => r.ipAddress === ipAddress).length >= 20)) {
      throw new ApiError('resource-exhausted', 'Too many password email requests.', 429);
    }
    this.emailRequests.push({email, ipAddress});
  }

  async invalidatePasswordResetToken(id) {
    this.resetTokens.find(r => r.id === id).used_at = new Date().toISOString();
  }

  async createPasswordResetToken({userId, tokenHash, purpose, expiresAt, ipAddress}) {
    if (purpose === 'setup') for (const old of this.resetTokens) {
      if (old.user_id === userId && old.purpose === 'setup' && !old.used_at) old.used_at = new Date().toISOString();
    }
    const row = {
      id: `reset-${this.nextReset++}`,
      user_id: userId,
      token_hash: tokenHash,
      purpose,
      expires_at: expiresAt,
      used_at: null,
      requested_ip: ipAddress,
    };
    this.resetTokens.push(row);
    return row;
  }

  async consumePasswordResetToken({tokenHash, purpose}, complete) {
    const row = this.resetTokens.find((token) => token.token_hash === tokenHash && token.purpose === purpose);
    if (!row || row.used_at || new Date(row.expires_at).getTime() <= Date.now()) return null;
    row.used_at = new Date().toISOString();
    await complete(row.user_id);
    return row;
  }

  async setUserPassword({userId, passwordHash}) {
    const user = this.users.get(userId);
    user.password_hash = passwordHash;
    user.requires_password_setup = false;
    user.password_reset_required = false;
    user.failed_login_count = 0;
    user.locked_until = null;
  }
}

async function setupStore() {
  const store = new MemoryAuthStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000001',
    email: 'admin@example.test',
    name: 'Admin',
    role: 'platform_admin',
    organization_id: null,
    branch_id: null,
    password_hash: await hashPassword('CorrectPass123'),
  });
  return store;
}

test('login success issues access and refresh tokens', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  const result = await service.login({email: 'ADMIN@example.test', password: 'CorrectPass123'}, {ipAddress: '127.0.0.1'});
  assert.equal(typeof result.accessToken, 'string');
  assert.equal(typeof result.refreshToken, 'string');
  assert.equal(result.user.role, 'platform_admin');
  assert.equal(store.sessions.length, 1);
});

test('login failure records attempt and rejects', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login({email: 'admin@example.test', password: 'wrong'}, {ipAddress: '127.0.0.1'}),
    (error) => error instanceof ApiError && error.code === 'unauthenticated',
  );
  assert.equal(store.loginAttempts.at(-1).reason, 'bad_password');
});

test('refresh rotates token and reuse revokes every user session', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  const first = await service.login({email: 'admin@example.test', password: 'CorrectPass123'});
  const second = await service.refresh(first.refreshToken);
  assert.notEqual(first.refreshToken, second.refreshToken);
  const oldHash = hmacToken(first.refreshToken, config.refreshTokenPepper);
  const oldSession = await store.findSessionByRefreshHash(oldHash);
  assert.ok(oldSession.rotated_at);
  assert.equal(oldSession.superseded_by, store.sessions[1].id);

  await assert.rejects(
    () => service.refresh(first.refreshToken),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
  assert.equal(store.sessions.every((session) => session.revoked_reason === 'refresh_token_reuse'), true);
});

test('rate limit rejects after email threshold', async () => {
  const store = await setupStore();
  for (let i = 0; i < config.loginEmailFailureLimit; i += 1) {
    store.loginAttempts.push({email: 'admin@example.test', ipAddress: '127.0.0.1', success: false});
  }
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login({email: 'admin@example.test', password: 'CorrectPass123'}, {ipAddress: '127.0.0.1'}),
    (error) => error instanceof ApiError && error.code === 'resource-exhausted' && error.status === 429,
  );
});

test('locked account rejects correct password', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  await assert.rejects(() => service.login({email: 'admin@example.test', password: 'wrong'}));
  await assert.rejects(() => service.login({email: 'admin@example.test', password: 'wrong'}));
  await assert.rejects(
    () => service.login({email: 'admin@example.test', password: 'CorrectPass123'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('password reset token is single use', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  const requested = await service.requestPasswordReset({email: 'admin@example.test'});
  await service.confirmPasswordReset({token: requested.resetToken, newPassword: 'NewCorrectPass123'});
  await assert.rejects(
    () => service.confirmPasswordReset({token: requested.resetToken, newPassword: 'AnotherPass123'}),
    (error) => error instanceof ApiError && error.code === 'invalid-argument',
  );
});

test('expired password reset token is rejected', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config);
  const requested = await service.requestPasswordReset({email: 'admin@example.test'});
  const tokenHash = hmacToken(requested.resetToken, config.passwordResetTokenPepper);
  store.resetTokens.find((token) => token.token_hash === tokenHash).expires_at = new Date(Date.now() - 1000).toISOString();
  await assert.rejects(
    () => service.confirmPasswordReset({token: requested.resetToken, newPassword: 'NewCorrectPass123'}),
    (error) => error instanceof ApiError && error.code === 'invalid-argument',
  );
});

for (const purpose of ['setup', 'reset']) {
  test(`${purpose} email uses the stored address, returns no token and is single use`, async () => {
    const store = await setupStore();
    if (purpose === 'setup') store.users.values().next().value.password_hash = null;
    const emails = [];
    const service = new AuthService(store, config, {sendPasswordEmail: async message => emails.push(message)});
    const result = await service.requestPasswordReset({email: 'ADMIN@example.test', purpose, returnUrl: 'https://evil.test'});
    assert.deepEqual(result, {ok: true});
    assert.equal(emails[0].email, 'admin@example.test');
    assert.equal(emails[0].purpose, purpose);
    assert.equal(store.resetTokens[0].token_hash, hmacToken(emails[0].token, config.passwordResetTokenPepper));
    await assert.rejects(() => service.confirmPasswordReset({token: emails[0].token, purpose, newPassword: 'short'}));
    assert.equal(store.resetTokens[0].used_at, null, 'invalid password must not consume the emailed link');
    await service.confirmPasswordReset({token: emails[0].token, purpose, newPassword: 'ReplacementPass123'});
    await assert.rejects(() => service.confirmPasswordReset({token: emails[0].token, purpose, newPassword: 'ReplacementPass123'}));
  });
}

test('failed email invalidates its token and never reports success', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config, {sendPasswordEmail: async () => {throw new ApiError('unavailable', 'Email unavailable', 503);}});
  await assert.rejects(() => service.requestPasswordReset({email: 'admin@example.test'}), {status: 503});
  assert.ok(store.resetTokens[0].used_at);
});

test('setup invitation defaults to 72 hours, replaces earlier tokens, and refuses activated accounts', async () => {
  const store = await setupStore();
  const user = store.users.values().next().value;
  user.password_hash = null;
  const emails = [];
  const service = new AuthService(store, config, {sendPasswordEmail: async message => emails.push(message)});
  await service.requestPasswordReset({email:user.email,purpose:'setup'});
  await service.requestPasswordReset({email:user.email,purpose:'setup'});
  assert.ok(Math.abs(new Date(emails[1].expiresAt).getTime()-Date.now()-72*3600000)<2000);
  await assert.rejects(service.setupPassword({token:emails[0].token,newPassword:'ReplacementPass123'}));
  await service.setupPassword({token:emails[1].token,newPassword:'ReplacementPass123'});
  await service.requestPasswordReset({email:user.email,purpose:'setup'});
  assert.equal(emails.length,2);
  await service.requestPasswordReset({email:user.email,purpose:'reset'});
  assert.ok(Math.abs(new Date(emails[2].expiresAt).getTime()-Date.now()-30*60000)<2000);
});

test('unknown email has generic response and cannot bypass request throttling', async () => {
  const store = await setupStore();
  const service = new AuthService(store, config, {sendPasswordEmail: async () => {throw new Error('Must not send');}});
  for (let i=0;i<5;i++) assert.deepEqual(await service.requestPasswordReset({email: 'unknown@example.test'}), {ok: true});
  await assert.rejects(() => service.requestPasswordReset({email: 'unknown@example.test'}), {status: 429});
  assert.equal(store.resetTokens.length, 0);
});

test('inactive organization blocks non-platform login', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000002',
    email: 'principal@example.test',
    name: 'Principal',
    role: 'principal',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    organization_is_active: false,
    branch_is_active: true,
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login({email: 'principal@example.test', password: 'CorrectPass123'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('inactive branch blocks non-platform session refresh', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000003',
    email: 'teacher@example.test',
    name: 'Teacher',
    role: 'teacher',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000202',
    organization_is_active: true,
    branch_is_active: true,
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const session = await service.login(
    {email: 'teacher@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  store.users.get('00000000-0000-4000-8000-000000000003').branch_is_active = false;
  await assert.rejects(
    () => service.refresh(session.refreshToken, {clientType: 'mobile'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('platform admin login is not blocked by inactive school status', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000009',
    email: 'platform-inactive-school@example.test',
    name: 'Platform Admin With School Context',
    role: 'platform_admin',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000202',
    organization_is_active: false,
    branch_is_active: false,
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const result = await service.login({
    email: 'platform-inactive-school@example.test',
    password: 'CorrectPass123',
  });
  assert.equal(result.user.role, 'platform_admin');
});

test('admin role value is no longer supported as platform-tier', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000004',
    email: 'legacy-admin@example.test',
    name: 'Legacy Admin',
    role: 'admin',
    organization_id: null,
    branch_id: null,
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login({email: 'legacy-admin@example.test', password: 'CorrectPass123'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('mobile login rejects administrator and accountant roles', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000005',
    email: 'administrator@example.test',
    name: 'Branch Administrator',
    role: 'administrator',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  store.addUser({
    id: '00000000-0000-4000-8000-000000000006',
    email: 'accountant@example.test',
    name: 'Accountant',
    role: 'accountant',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  for (const email of ['administrator@example.test', 'accountant@example.test']) {
    await assert.rejects(
      () => service.login({email, password: 'CorrectPass123'}, {clientType: 'mobile'}),
      (error) => error instanceof ApiError && error.code === 'permission-denied',
    );
  }
});

test('mobile login allows principal with teacher-equivalent access role', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000007',
    email: 'mobile-principal@example.test',
    name: 'Mobile Principal',
    role: 'principal',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const result = await service.login(
    {email: 'mobile-principal@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  assert.equal(result.user.role, 'principal');
});

test('web login rejects teacher while mobile login allows teacher', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000011',
    email: 'teacher-web-block@example.test',
    name: 'Mobile Teacher',
    role: 'teacher',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login(
      {email: 'teacher-web-block@example.test', password: 'CorrectPass123'},
      {clientType: 'web'},
    ),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
  const result = await service.login(
    {email: 'teacher-web-block@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  assert.equal(result.user.role, 'teacher');
});

test('web login rejects parent while mobile login allows parent', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000013',
    email: 'parent-web-block@example.test',
    name: 'Mobile Parent',
    role: 'parent',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  await assert.rejects(
    () => service.login(
      {email: 'parent-web-block@example.test', password: 'CorrectPass123'},
      {clientType: 'web'},
    ),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
  const result = await service.login(
    {email: 'parent-web-block@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  assert.equal(result.user.role, 'parent');
});

test('web refresh rejects a mobile-issued teacher session', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000012',
    email: 'teacher-refresh-web-block@example.test',
    name: 'Refresh Teacher',
    role: 'teacher',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const session = await service.login(
    {email: 'teacher-refresh-web-block@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  await assert.rejects(
    () => service.refresh(session.refreshToken, {clientType: 'web'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('web refresh rejects a mobile-issued parent session', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000014',
    email: 'parent-refresh-web-block@example.test',
    name: 'Refresh Parent',
    role: 'parent',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const session = await service.login(
    {email: 'parent-refresh-web-block@example.test', password: 'CorrectPass123'},
    {clientType: 'mobile'},
  );
  await assert.rejects(
    () => service.refresh(session.refreshToken, {clientType: 'web'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('mobile refresh rejects a web-issued administrator session', async () => {
  const store = await setupStore();
  store.addUser({
    id: '00000000-0000-4000-8000-000000000008',
    email: 'web-administrator@example.test',
    name: 'Web Administrator',
    role: 'administrator',
    organization_id: '00000000-0000-4000-8000-000000000101',
    branch_id: '00000000-0000-4000-8000-000000000201',
    password_hash: await hashPassword('CorrectPass123'),
  });
  const service = new AuthService(store, config);
  const session = await service.login({email: 'web-administrator@example.test', password: 'CorrectPass123'});
  await assert.rejects(
    () => service.refresh(session.refreshToken, {clientType: 'mobile'}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});
