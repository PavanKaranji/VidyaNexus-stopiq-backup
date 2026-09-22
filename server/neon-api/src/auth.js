const {AuthService} = require('./auth_service');
const {ApiError} = require('./errors');

async function verifyAccessToken(req, _res, next) {
  try {
    const header = String(req.headers.authorization ?? '');
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) throw new ApiError('unauthenticated', 'Missing access token.');
    const auth = new AuthService({}).verifyAccessToken(match[1]);
    req.auth = {
      userId: auth.userId,
      sessionId: auth.sessionId,
      uid: auth.userId,
    };
    next();
  } catch (error) {
    if (error instanceof ApiError) return next(error);
    return next(new ApiError('unauthenticated', 'Invalid access token.'));
  }
}

module.exports = {
  verifyAccessToken,
};
