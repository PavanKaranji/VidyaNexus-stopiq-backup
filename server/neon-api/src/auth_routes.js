const {AuthService} = require('./auth_service');
const {PgAuthStore} = require('./auth_store');
const {verifyAccessToken} = require('./auth');
const {withClient} = require('./db');

function meta(req) {
  return {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'] ?? null,
    clientType: req.headers['x-vidya-client'] ?? 'web',
  };
}

function authRoutes(app) {
  app.post('/auth/login', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).login(req.body ?? {}, meta(req)));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/refresh', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).refresh(req.body?.refreshToken, meta(req)));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/logout', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).logout(req.body?.refreshToken));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/auth/me', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).me(req.auth.userId));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/password/setup', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).setupPassword(req.body ?? {}));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/password-reset/request', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).requestPasswordReset(req.body ?? {}, meta(req)));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/password-reset/confirm', async (req, res, next) => {
    try {
      const result = await withClient((client) => new AuthService(new PgAuthStore(client)).confirmPasswordReset(req.body ?? {}));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
}

module.exports = {
  authRoutes,
};
