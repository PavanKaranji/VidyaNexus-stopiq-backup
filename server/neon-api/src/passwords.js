const argon2 = require('../../../node_modules/argon2');
const {ApiError} = require('./errors');

function assertPasswordComplexity(password) {
  const value = String(password ?? '');
  if (value.length < 10) {
    throw new ApiError('invalid-argument', 'Password must be at least 10 characters.');
  }
  const normalized = value.toLowerCase();
  const common = ['password', 'password123', '1234567890', 'qwerty12345', 'vidyanexus'];
  if (common.includes(normalized)) {
    throw new ApiError('invalid-argument', 'Password is too common.');
  }
}

async function hashPassword(password) {
  assertPasswordComplexity(password);
  return argon2.hash(String(password), {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
}

async function verifyPassword(hash, password) {
  if (!hash) return false;
  try {
    return await argon2.verify(hash, String(password ?? ''));
  } catch {
    return false;
  }
}

module.exports = {
  assertPasswordComplexity,
  hashPassword,
  verifyPassword,
};
