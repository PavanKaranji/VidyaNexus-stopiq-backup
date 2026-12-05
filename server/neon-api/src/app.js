const express = require('express');
const {verifyAccessToken} = require('./auth');
const {authRoutes} = require('./auth_routes');
const {feeRoutes} = require('./fee_routes');
const {feePaymentSubmissionRoutes} = require('./fee_payment_submission_routes');
const {platformRoutes} = require('./platform_routes');
const {schoolRoutes} = require('./school_routes');
const {attendanceRoutes} = require('./attendance_routes');
const {leaveRoutes} = require('./leave_routes');
const {timetableRoutes} = require('./timetable_routes');
const {calendarRoutes} = require('./calendar_routes');
const {examRoutes} = require('./exam_routes');
const {notificationRoutes} = require('./notification_routes');
const {mobileRoutes} = require('./mobile_routes');
const {runGuardedMutation} = require('./guarded_mutations');
const {ApiError} = require('./errors');
const {trustedProxyHops} = require('./deployment_config');

const DEFAULT_CORS_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
];

function getAllowedCorsOrigins() {
  const configured = process.env.CORS_ORIGINS?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return new Set(configured?.length ? configured : process.env.NODE_ENV === 'production' ? [] : DEFAULT_CORS_ORIGINS);
}

function corsMiddleware(req, res, next) {
  const origin = req.headers.origin;
  const allowedOrigins = getAllowedCorsOrigins();

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Vidya-Client');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  }

  if (req.method === 'OPTIONS') {
    return res.status(origin && allowedOrigins.has(origin) ? 204 : 403).end();
  }

  return next();
}

function createApp() {
  const app = express();
  app.set('trust proxy', trustedProxyHops());
  app.disable('x-powered-by');
  app.use(corsMiddleware);
  app.use('/api/learning-resources',verifyAccessToken,express.json({limit:'13mb'}));
  require('./stopiq/routes').mountStopiq(app);
  app.use(express.json({limit: '1mb'}));

  app.get('/healthz', (_req, res) => {
    res.json({ok: true});
  });

  authRoutes(app);
  feePaymentSubmissionRoutes(app);
  feeRoutes(app);
  platformRoutes(app);
  schoolRoutes(app);
  attendanceRoutes(app);
  leaveRoutes(app);
  timetableRoutes(app);
  calendarRoutes(app);
  examRoutes(app);
  notificationRoutes(app);
  mobileRoutes(app);

  app.post('/api/guarded-mutation', verifyAccessToken, runGuardedMutation);

  app.use((req, _res, next) => {
    next(new ApiError('not-found', `No route for ${req.method} ${req.path}`));
  });

  app.use((error, _req, res, _next) => {
    const status = Number(error.status ?? 500);
    res.status(status).json({
      error: {
        code: error.code ?? 'internal',
        message: error.message ?? 'Internal server error.',
      },
    });
  });

  return app;
}

module.exports = {
  createApp,
};
