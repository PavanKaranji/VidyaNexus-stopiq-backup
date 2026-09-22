const {ApiError} = require('./errors');

function passwordEmailConfig(env = process.env) {
  if (!env.RESEND_API_KEY && env.NODE_ENV !== 'production') return null;
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM || !env.WEB_APP_URL) {
    throw new Error('RESEND_API_KEY, EMAIL_FROM and WEB_APP_URL are required for password email delivery.');
  }
  const url = new URL(env.WEB_APP_URL);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !(env.NODE_ENV !== 'production' && local && url.protocol === 'http:')) ||
      url.username || url.password || url.search || url.hash || url.pathname !== '/' ||
      (env.NODE_ENV === 'production' && local)) {
    throw new Error('WEB_APP_URL must be the public HTTPS web origin, without a path or credentials.');
  }
  if (/[\r\n]/.test(env.EMAIL_FROM) || !env.EMAIL_FROM.includes('@')) {
    throw new Error('EMAIL_FROM must be a verified Resend sender address.');
  }
  return {apiKey: env.RESEND_API_KEY, from: env.EMAIL_FROM, webOrigin: url.origin};
}

function createPasswordEmailSender(config, fetchImpl = globalThis.fetch) {
  return async ({email, token, purpose, expiresAt, requestId}) => {
    const link = new URL('/login', config.webOrigin);
    // Fragments never reach hosting access logs or HTTP referrers.
    link.hash = new URLSearchParams({[purpose === 'setup' ? 'setupToken' : 'resetToken']: token}).toString();
    const subject = purpose === 'setup' ? 'Set up your Vidya Nexus password' : 'Reset your Vidya Nexus password';
    try {
      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {'Authorization': `Bearer ${config.apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `password-${requestId}`},
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({from: config.from, to: [email], subject,
          text: `${subject}\n\n${link.href}\n\nThis single-use link expires at ${new Date(expiresAt).toISOString()}.\nAfter saving your password, sign in using your usual web or mobile app.\nIf you did not request this email, ignore it.`}),
      });
      const result = await response.json();
      if (!response.ok || typeof result.id !== 'string' || !result.id) throw new Error('Email not accepted');
      return {id: result.id};
    } catch {
      // Provider responses can contain recipient addresses or credentials. Never forward them.
      throw new ApiError('unavailable', 'Password email could not be sent. Please try again later.', 503);
    }
  };
}

function passwordEmailSender() {
  const config = passwordEmailConfig();
  return config ? createPasswordEmailSender(config) : null;
}

module.exports = {passwordEmailConfig, createPasswordEmailSender, passwordEmailSender};
