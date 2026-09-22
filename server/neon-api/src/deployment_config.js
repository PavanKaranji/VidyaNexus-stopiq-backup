const {passwordEmailConfig} = require('./password_email');
const {authConfig} = require('./auth_config');
const {verifiedDatabaseConfig} = require('./database_config');

function trustedProxyHops(env = process.env) {
  const value = env.TRUST_PROXY_HOPS ?? '0';
  if (!['0', '1'].includes(value)) throw new Error('TRUST_PROXY_HOPS must be 0 (direct) or 1 (single trusted ingress).');
  return Number(value);
}

function listenConfig(env = process.env) {
  const port = Number(env.PORT ?? 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port.');
  const host = env.HOST ?? (env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
  if (env.NODE_ENV === 'production' && host !== '0.0.0.0') throw new Error('Production HOST must be 0.0.0.0.');
  return {port, host};
}

function validateProductionConfig() {
  if (process.env.RENDER === 'true' && process.env.NODE_ENV !== 'production') throw new Error('Render requires NODE_ENV=production.');
  if (process.env.NODE_ENV !== 'production') return;
  listenConfig();
  trustedProxyHops();
  if (process.env.RENDER === 'true' && process.env.TRUST_PROXY_HOPS !== '1') {
    throw new Error('Set TRUST_PROXY_HOPS=1 for the single Render ingress; do not expose the Node port directly.');
  }
  passwordEmailConfig();
  const auth = authConfig();
  for (const key of ['jwtAccessSecret', 'refreshTokenPepper', 'passwordResetTokenPepper']) {
    if (auth[key].length < 32 || /^(test-|replace-)/.test(auth[key])) throw new Error(`${key} must be a strong production secret.`);
  }
  verifiedDatabaseConfig(process.env.DATABASE_URL);
  for (const key of ['PAYMENT_PROOF_STORAGE_ROOT', 'LEARNING_RESOURCE_STORAGE_ROOT']) {
    if (!process.env[key]?.startsWith('/')) throw new Error(`${key} must be an absolute persistent storage path.`);
  }
  const origins = (process.env.CORS_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean);
  if (!origins.length) throw new Error('CORS_ORIGINS is required in production.');
  for (const origin of origins) {
    const url = new URL(origin);
    if (url.protocol !== 'https:' || url.origin !== origin || ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
      throw new Error('Production CORS_ORIGINS must contain exact public HTTPS origins without trailing slashes.');
    }
  }
}

module.exports = {trustedProxyHops, listenConfig, validateProductionConfig};
