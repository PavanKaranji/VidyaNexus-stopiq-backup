const fs = require('fs/promises');
const path = require('path');
const {createHash} = require('crypto');
const {ApiError} = require('./errors');

const MAX_PAYMENT_PROOF_BYTES = 10 * 1024 * 1024;

function paymentProofStorageRoot() {
  const configured = process.env.PAYMENT_PROOF_STORAGE_ROOT;
  if (configured) return path.resolve(configured);
  if (process.env.NODE_ENV === 'production') {
    throw new ApiError('failed-precondition', 'PAYMENT_PROOF_STORAGE_ROOT is required.');
  }
  return path.resolve(process.cwd(), '.local/payment-proofs');
}

function safeExtension(file) {
  const contentType = String(file?.mimetype ?? '').toLowerCase();
  if (contentType === 'image/png') return '.png';
  if (contentType === 'image/jpeg' || contentType === 'image/jpg') return '.jpg';
  if (contentType === 'image/webp') return '.webp';
  const original = String(file?.originalname ?? '').toLowerCase();
  const ext = path.extname(original);
  if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) return ext === '.jpeg' ? '.jpg' : ext;
  return '.img';
}

function assertImageUpload(file) {
  if (!file || !Buffer.isBuffer(file.buffer)) {
    throw new ApiError('invalid-argument', 'A payment proof screenshot file is required.');
  }
  if (file.buffer.length <= 0 || file.buffer.length > MAX_PAYMENT_PROOF_BYTES) {
    throw new ApiError('invalid-argument', 'Payment proof screenshot must be between 1 byte and 10 MB.');
  }
  const contentType = String(file.mimetype ?? '').toLowerCase();
  if (!contentType.startsWith('image/')) {
    throw new ApiError('invalid-argument', 'Payment proof must be an image screenshot.');
  }
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function paymentProofStorageKey({organizationId, branchId, academicYearId, studentId, submissionId}, file) {
  return [
    'fee-payment-proofs',
    `org-${organizationId}`,
    `branch-${branchId}`,
    `ay-${academicYearId}`,
    `student-${studentId}`,
    `submission-${submissionId}`,
    `proof${safeExtension(file)}`,
  ].join('/');
}

class FilesystemPaymentProofStorage {
  constructor(root = paymentProofStorageRoot()) {
    this.provider = 'filesystem';
    this.root = root;
  }

  pathForKey(key) {
    if (!key || key.includes('..') || path.isAbsolute(key)) {
      throw new ApiError('invalid-argument', 'Payment proof storage key is invalid.');
    }
    return path.join(this.root, key);
  }

  async put(key, buffer) {
    const filePath = this.pathForKey(key);
    await fs.mkdir(path.dirname(filePath), {recursive: true});
    await fs.writeFile(filePath, buffer, {flag: 'wx'});
  }

  async get(key) {
    return fs.readFile(this.pathForKey(key));
  }

  async delete(key) {
    try {
      await fs.unlink(this.pathForKey(key));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
}

module.exports = {
  FilesystemPaymentProofStorage,
  MAX_PAYMENT_PROOF_BYTES,
  assertImageUpload,
  paymentProofStorageKey,
  sha256,
};
