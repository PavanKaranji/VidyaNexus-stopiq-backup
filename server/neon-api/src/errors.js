class ApiError extends Error {
  constructor(code, message, status = statusForCode(code)) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

function statusForCode(code) {
  switch (code) {
    case 'unauthenticated':
      return 401;
    case 'permission-denied':
      return 403;
    case 'not-found':
      return 404;
    case 'already-exists':
      return 409;
    case 'invalid-argument':
    case 'failed-precondition':
      return 400;
    case 'resource-exhausted':
      return 429;
    default:
      return 500;
  }
}

module.exports = {
  ApiError,
};
