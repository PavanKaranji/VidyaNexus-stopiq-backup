const Busboy = require('../../../node_modules/busboy');
const {verifyAccessToken} = require('./auth');
const {withClient} = require('./db');
const {ApiError} = require('./errors');
const {
  FilesystemPaymentProofStorage,
  MAX_PAYMENT_PROOF_BYTES,
} = require('./payment_proof_storage');
const {
  createPaymentSubmission,
  getPaymentSubmission,
  listPaymentSubmissions,
  confirmPaymentSubmission,
  rejectPaymentSubmission,
} = require('./fee_payment_submissions');

function uploadScreenshot(req, res, next) {
  const contentType = req.headers['content-type'] ?? '';
  if (!String(contentType).toLowerCase().startsWith('multipart/form-data')) {
    return next(new ApiError('invalid-argument', 'Payment proof submission must be multipart/form-data.'));
  }

  const fields = {};
  let file = null;
  let settled = false;

  function finish(error) {
    if (settled) return;
    settled = true;
    if (error) return next(error);
    req.body = fields;
    req.file = file;
    return next();
  }

  try {
    const busboy = Busboy({
      headers: req.headers,
      limits: {
        fileSize: MAX_PAYMENT_PROOF_BYTES,
        files: 1,
      },
    });

    busboy.on('field', (name, value) => {
      fields[name] = value;
    });

    busboy.on('file', (name, stream, info) => {
      if (name !== 'screenshot') {
        stream.resume();
        return;
      }
      const chunks = [];
      let size = 0;
      stream.on('data', (chunk) => {
        size += chunk.length;
        chunks.push(chunk);
      });
      stream.on('limit', () => {
        finish(new ApiError('invalid-argument', 'Payment proof screenshot must be 10 MB or smaller.'));
      });
      stream.on('end', () => {
        if (settled) return;
        file = {
          fieldname: name,
          originalname: info?.filename ?? 'payment-proof',
          mimetype: info?.mimeType ?? 'application/octet-stream',
          buffer: Buffer.concat(chunks, size),
          size,
        };
      });
    });

    busboy.on('filesLimit', () => {
      finish(new ApiError('invalid-argument', 'Only one payment proof screenshot may be uploaded.'));
    });
    busboy.on('error', finish);
    busboy.on('finish', () => finish());

    req.pipe(busboy);
  } catch (error) {
    return next(error);
  }
}

function feePaymentSubmissionRoutes(app) {
  app.post(
    '/fees/payment-submissions',
    verifyAccessToken,
    uploadScreenshot,
    async (req, res, next) => {
      try {
        const result = await withClient((client) => createPaymentSubmission({
          client,
          auth: req.auth,
          input: req.body ?? {},
          file: req.file,
          storage: new FilesystemPaymentProofStorage(),
        }));
        res.status(201).json(result);
      } catch (error) {
        next(error);
      }
    },
  );

  app.get('/fees/payment-submissions', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient((client) => listPaymentSubmissions({
        client,
        auth: req.auth,
        query: req.query ?? {},
      }));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/fees/payment-submissions/:id/screenshot', verifyAccessToken, async (req, res, next) => {
    try {
      const storage = new FilesystemPaymentProofStorage();
      const result = await withClient((client) => getPaymentSubmission({
        client,
        auth: req.auth,
        submissionId: req.params.id,
      }));
      const screenshot = await storage.get(result.feePaymentSubmission.storageKey);
      res.type('application/octet-stream').send(screenshot);
    } catch (error) {
      next(error);
    }
  });

  app.get('/fees/payment-submissions/:id', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient((client) => getPaymentSubmission({
        client,
        auth: req.auth,
        submissionId: req.params.id,
      }));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/fees/payment-submissions/:id/confirm', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient((client) => confirmPaymentSubmission({
        client,
        auth: req.auth,
        submissionId: req.params.id,
      }));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/fees/payment-submissions/:id/reject', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient((client) => rejectPaymentSubmission({
        client,
        auth: req.auth,
        submissionId: req.params.id,
        rejectionReason: req.body?.rejectionReason,
      }));
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
}

module.exports = {
  feePaymentSubmissionRoutes,
};
