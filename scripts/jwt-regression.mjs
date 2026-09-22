import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';

process.env.NODE_ENV = 'test';

const require = createRequire(import.meta.url);
const {AuthService} = require('../server/neon-api/src/auth_service');
const {ApiError} = require('../server/neon-api/src/errors');

const config = {
  jwtAccessSecret: 'test-access-secret-minimum-32-bytes',
  refreshTokenPepper: 'test-refresh-pepper-minimum-32-bytes',
  passwordResetTokenPepper: 'test-reset-pepper-minimum-32-bytes',
  accessTokenTtlSeconds: 900,
  refreshTokenTtlDays: 30,
  loginWindowMinutes: 15,
  loginEmailFailureLimit: 5,
  loginIpFailureLimit: 20,
  accountLockFailures: 5,
  accountLockMinutes: 15,
  passwordResetTtlMinutes: 30,
};

const service = new AuthService({}, config);

function b64Json(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function signedToken({header = {alg: 'HS256', typ: 'JWT'}, payload, secret = config.jwtAccessSecret}) {
  const signingInput = `${b64Json(header)}.${b64Json(payload)}`;
  const signature = crypto.createHmac('sha256', secret).update(signingInput).digest('base64url');
  return `${signingInput}.${signature}`;
}

function validPayload(overrides = {}) {
  const now = Math.floor(Date.now() / 1000);
  return {
    sub: '00000000-0000-4000-8000-000000000001',
    sid: '00000000-0000-4000-8000-000000000101',
    iss: 'vidya-nexus-api',
    aud: 'vidya-nexus',
    iat: now,
    exp: now + 900,
    ...overrides,
  };
}

function assertJwtRejected(token) {
  assert.throws(
    () => service.verifyAccessToken(token),
    (error) => error instanceof ApiError && error.code === 'unauthenticated',
  );
}

test('valid HS256 token is accepted', () => {
  const token = service.signAccessToken(
    {id: '00000000-0000-4000-8000-000000000001'},
    '00000000-0000-4000-8000-000000000101',
  );
  assert.deepEqual(service.verifyAccessToken(token), {
    userId: '00000000-0000-4000-8000-000000000001',
    sessionId: '00000000-0000-4000-8000-000000000101',
  });
});

test('expired token is rejected', () => {
  const token = signedToken({payload: validPayload({iat: 1000, exp: 1001})});
  assertJwtRejected(token);
});

test('tampered signature is rejected', () => {
  const token = service.signAccessToken(
    {id: '00000000-0000-4000-8000-000000000001'},
    '00000000-0000-4000-8000-000000000101',
  );
  const parts = token.split('.');
  parts[2] = `${parts[2].slice(0, -1)}${parts[2].endsWith('A') ? 'B' : 'A'}`;
  assertJwtRejected(parts.join('.'));
});

test('wrong algorithm is rejected even when the signature is otherwise valid', () => {
  const token = signedToken({
    header: {alg: 'none', typ: 'JWT'},
    payload: validPayload(),
  });
  assertJwtRejected(token);
});

test('future issued-at token is rejected', () => {
  const now = Math.floor(Date.now() / 1000);
  const token = signedToken({payload: validPayload({iat: now + 120, exp: now + 900})});
  assertJwtRejected(token);
});

test('token expiring before issued-at is rejected', () => {
  const now = Math.floor(Date.now() / 1000);
  const token = signedToken({payload: validPayload({iat: now + 120, exp: now + 60})});
  assertJwtRejected(token);
});
