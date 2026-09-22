import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createGuardedSetupMutationHandler } = require('../functions/guarded_setup');

class HttpsError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const queries = [];
let carryForwardRows = [];
let carryForwardDisputedStudents = new Set();
let carryForwardTrackingKeys = new Set();
let paymentSubmissions = new Map();
let paymentSubmissionUtrs = new Set();
let paymentSubmissionHashes = new Set();
let storageObjects = new Map();
let activeCaller = {
  id: 'user-accountant-a',
  role: 'accountant',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

const proofBytes = Buffer.from('valid-upi-payment-proof-image');
const proofHash = crypto.createHash('sha256').update(proofBytes).digest('hex');
const alternateProofBytes = Buffer.from('alternate-upi-payment-proof-image');
const alternateProofHash = crypto.createHash('sha256').update(alternateProofBytes).digest('hex');
const proofPath = 'fee-payment-proofs/org-a/branch-a/ay-branch-a/student-a/submission-a/proof.png';
const alternateProofPath = 'fee-payment-proofs/org-a/branch-a/ay-branch-a/student-a/submission-b/proof.png';
const duplicateProofPath = 'fee-payment-proofs/org-a/branch-a/ay-branch-a/student-a/submission-c/proof.png';

function resetPaymentProofState() {
  paymentSubmissions = new Map();
  paymentSubmissionUtrs = new Set();
  paymentSubmissionHashes = new Set();
  storageObjects = new Map([
    [proofPath, proofBytes],
    [alternateProofPath, alternateProofBytes],
    [duplicateProofPath, proofBytes],
  ]);
}

function push(sql, params) {
  queries.push({ sql: String(sql).replace(/\s+/g, ' ').trim().toLowerCase(), params });
}

function createMockClient() {
  return {
    async query(sql, params = []) {
      push(sql, params);
      const text = String(sql).replace(/\s+/g, ' ').toLowerCase();
      const first = params[0];

      if (text === 'begin' || text === 'commit' || text === 'rollback') {
        return { rows: [], rowCount: 0 };
      }

      if (text.includes('with balances as') && text.includes('from students')) {
        return { rows: carryForwardRows, rowCount: carryForwardRows.length };
      }

      if (text.includes('from students')) {
        return {
          rows: [{
            id: first,
            organization_id: 'org-a',
            branch_id: 'branch-a',
            class_id: 'class-a',
            parent_id: 'parent-a',
            status: 'active',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from academic_years')) {
        const branchId = first === 'ay-branch-b' ? 'branch-b' : 'branch-a';
        const isTargetYear = first === 'ay-target';
        return {
          rows: [{
            id: first,
            organization_id: branchId === 'branch-a' ? 'org-a' : 'org-b',
            branch_id: branchId,
            name: isTargetYear ? 'AY Target' : 'AY Source',
            start_date: isTargetYear ? '2027-04-01' : '2026-04-01',
            end_date: isTargetYear ? '2028-03-31' : '2027-03-31',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from fee_disputes')) {
        const studentId = params[0];
        if (carryForwardDisputedStudents.has(studentId)) {
          return { rows: [{ id: `dispute-${studentId}`, fee_category: 'ACADEMIC', status: 'open' }], rowCount: 1 };
        }
        return { rows: [], rowCount: 0 };
      }

      if (text.includes('insert into fee_payment_submissions')) {
        const row = {
          id: params[0],
          organization_id: params[1],
          branch_id: params[2],
          academic_year_id: params[3],
          student_id: params[4],
          fee_category: params[5],
          academic_fee_entry_id: params[6],
          non_academic_fee_assignment_id: params[7],
          amount_claimed: params[8],
          upi_transaction_id: params[9],
          screenshot_storage_path: params[10],
          screenshot_sha256: params[11],
          submitted_by: params[12],
          status: 'pending',
          rejection_reason: null,
          reviewed_by: null,
          reviewed_at: null,
          confirmed_fee_payment_id: null,
          confirmed_ledger_entry_id: null,
          submitted_at: '2026-08-14T12:00:00.000Z',
        };
        const utrKey = `${row.organization_id}:${row.branch_id}:${row.upi_transaction_id}`;
        const hashKey = `${row.organization_id}:${row.branch_id}:${row.screenshot_sha256}`;
        if (paymentSubmissionUtrs.has(utrKey) || paymentSubmissionHashes.has(hashKey)) {
          const error = new Error('duplicate key value violates unique constraint');
          error.code = '23505';
          throw error;
        }
        paymentSubmissionUtrs.add(utrKey);
        paymentSubmissionHashes.add(hashKey);
        paymentSubmissions.set(row.id, row);
        return { rows: [{ id: row.id, screenshot_sha256: row.screenshot_sha256 }], rowCount: 1 };
      }

      if (text.includes('from fee_payment_submissions')) {
        if (text.includes("ps.status = 'rejected'")) {
          const rows = [...paymentSubmissions.values()]
            .filter((row) => row.branch_id === params[0] && row.status === 'rejected' && (!params[1] || row.academic_year_id === params[1]));
          return { rows, rowCount: rows.length };
        }
        const row = paymentSubmissions.get(first);
        return { rows: row ? [row] : [], rowCount: row ? 1 : 0 };
      }

      if (text.includes("update fee_payment_submissions set status = 'rejected'")) {
        const row = paymentSubmissions.get(params[0]);
        row.status = 'rejected';
        row.rejection_reason = params[1];
        row.reviewed_by = params[2];
        row.reviewed_at = '2026-08-14T12:05:00.000Z';
        return { rows: [{ id: row.id }], rowCount: 1 };
      }

      if (text.includes("update fee_payment_submissions set status = 'confirmed'")) {
        const row = paymentSubmissions.get(params[0]);
        row.status = 'confirmed';
        row.reviewed_by = params[1];
        row.reviewed_at = '2026-08-14T12:05:00.000Z';
        row.confirmed_fee_payment_id = params[2];
        row.confirmed_ledger_entry_id = params[3];
        return { rows: [{ id: row.id }], rowCount: 1 };
      }

      if (text.includes('insert into notifications')) {
        return { rows: [{ id: 'notification-a' }], rowCount: 1 };
      }

      if (text.includes('insert into fee_carry_forward_runs')) {
        return { rows: [{ id: 'carry-run-a' }], rowCount: 1 };
      }

      if (text.includes('insert into fee_carry_forward_entries')) {
        const key = `${params[3]}:${params[4]}:${params[5]}:${params[6]}`;
        if (carryForwardTrackingKeys.has(key)) {
          return { rows: [], rowCount: 0 };
        }
        carryForwardTrackingKeys.add(key);
        return { rows: [{ id: `carry-entry-${params[3]}-${params[6]}` }], rowCount: 1 };
      }

      if (
        text.includes('update fee_carry_forward_entries') ||
        text.includes('update fee_carry_forward_runs')
      ) {
        return { rows: [], rowCount: 1 };
      }

      if (text.includes('from academic_fee_entries')) {
        return {
          rows: [{
            id: first,
            organization_id: 'org-a',
            branch_id: 'branch-a',
            academic_year_id: 'ay-branch-a',
            student_id: 'student-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('insert into fee_payments')) {
        return { rows: [{ id: String(first ?? '').startsWith('payment-') ? first : 'payment-created' }], rowCount: 1 };
      }

      if (text.includes('insert into fee_ledger_entries')) {
        return { rows: [{ id: 'ledger-created' }], rowCount: 1 };
      }

      if (text.includes('insert into fee_receipt_sequences')) {
        return { rows: [], rowCount: 1 };
      }

      if (text.includes('from fee_receipt_sequences') && text.includes('for update')) {
        return { rows: [{ id: 'seq-a', next_number: 42 }], rowCount: 1 };
      }

      if (text.includes('update fee_receipt_sequences set next_number')) {
        return { rows: [], rowCount: 1 };
      }

      if (text.includes('insert into fee_receipts')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      return { rows: [], rowCount: 0 };
    },
  };
}

const handler = createGuardedSetupMutationHandler({
  HttpsError,
  withClient: async (action) => action(createMockClient()),
  loadCallerContext: async () => activeCaller,
  isPlatformRole: (role) => ['platform_admin', 'super_admin'].includes(String(role).toLowerCase()),
  normalizeRole: (role) => String(role ?? '').trim().toLowerCase(),
  storageBucket: () => ({
    file(path) {
      return {
        async getMetadata() {
          const bytes = storageObjects.get(path);
          if (!bytes) throw new Error('not found');
          return [{
            size: String(bytes.length),
            contentType: 'image/png',
          }];
        },
        async download() {
          const bytes = storageObjects.get(path);
          if (!bytes) throw new Error('not found');
          return [bytes];
        },
      };
    },
  }),
});

async function expectError(code, request) {
  await assert.rejects(
    () => handler(request),
    (error) => {
      assert.equal(error.code, code);
      return true;
    },
  );
}

await expectError('invalid-argument', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordFeePayment',
    input: {
      studentId: 'student-a',
      feeCategory: 'ACADEMIC',
      amountPaid: 100,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
    },
  },
});

await expectError('permission-denied', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordFeePayment',
    input: {
      studentId: 'student-a',
      academicYearId: 'ay-branch-b',
      feeCategory: 'ACADEMIC',
      amountPaid: 100,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
    },
  },
});

queries.length = 0;
const payment = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordFeePayment',
    input: {
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'academic',
      amountPaid: 250,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
      reference: 'receipt-1',
    },
  },
});

assert.deepEqual(payment, {
  feePayment_insert: { id: 'payment-created' },
  feeLedgerEntry_insert: { id: 'ledger-created' },
});
assert(queries.some((q) => q.sql.includes('insert into fee_payments') && q.sql.includes('academic_year_id') && q.sql.includes('fee_category')));
const paymentLedger = queries.find((q) => q.sql.includes('insert into fee_ledger_entries'));
assert(paymentLedger, 'payment should append a ledger entry');
assert.equal(paymentLedger.params[2], 'ay-branch-a');
assert.equal(paymentLedger.params[5], 'ACADEMIC');
assert.equal(paymentLedger.params[8], -250);

await expectError('invalid-argument', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordFeePaymentWithReceipt',
    input: {
      paymentId: 'payment-a',
      receiptId: 'receipt-a',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'other',
      amountPaid: 100,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
      receiptNumber: 'VN-1',
      feeTitle: 'Fee',
      subtotalAmount: 100,
    },
  },
});

queries.length = 0;
const paymentWithReceipt = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordFeePaymentWithReceipt',
    input: {
      paymentId: 'payment-with-receipt-a',
      receiptId: 'receipt-a',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'ACADEMIC',
      amountPaid: 100,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
      receiptNumber: 'CLIENT-FORGED-RECEIPT',
      feeTitle: 'Tuition',
      subtotalAmount: 100,
    },
  },
});
assert.deepEqual(paymentWithReceipt, {
  feePayment_insert: { id: 'payment-with-receipt-a' },
  feeReceipt_insert: { id: 'receipt-a' },
  feeLedgerEntry_insert: { id: 'ledger-created' },
});
assert(queries.some((q) => q.sql.includes('from fee_receipt_sequences') && q.sql.includes('for update')));
assert(queries.some((q) => q.sql.includes('update fee_receipt_sequences set next_number = next_number + 1')));
const receiptInsert = queries.find((q) => q.sql.includes('insert into fee_receipts'));
assert(receiptInsert, 'payment with receipt should insert a receipt');
assert.equal(receiptInsert.params[6], 'VN-BRANCH-AYBRANCH-000042');
assert(!receiptInsert.params.includes('CLIENT-FORGED-RECEIPT'));

queries.length = 0;
const status = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'UpdateAcademicFeeEntryStatus',
    input: {
      academicFeeEntryId: 'entry-a',
      status: 'paid',
      paidDate: '2026-08-14',
      statusNote: 'Recorded by ledger.',
    },
  },
});

assert.deepEqual(status, { feeLedgerEntry_insert: { id: 'ledger-created' } });
assert(!queries.some((q) => q.sql.includes('update academic_fee_entries set status')));
assert(queries.some((q) => q.sql.includes('insert into fee_ledger_entries')));

resetPaymentProofState();
activeCaller = {
  id: 'parent-a',
  role: 'parent',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
queries.length = 0;
const pendingProof = await handler({
  auth: { uid: 'firebase-parent-a' },
  data: {
    operation: 'SubmitFeePaymentProof',
    input: {
      submissionId: 'submission-a',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'ACADEMIC',
      amountClaimed: 333,
      upiTransactionId: ' utr-001 ',
      screenshotStoragePath: proofPath,
    },
  },
});
assert.deepEqual(pendingProof, {
  feePaymentSubmission_insert: { id: 'submission-a' },
  screenshotSha256: proofHash,
});
assert(queries.some((q) => q.sql.includes('insert into fee_payment_submissions')));
assert(!queries.some((q) => q.sql.includes('insert into fee_ledger_entries')));

await expectError('already-exists', {
  auth: { uid: 'firebase-parent-a' },
  data: {
    operation: 'SubmitFeePaymentProof',
    input: {
      submissionId: 'submission-b',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'ACADEMIC',
      amountClaimed: 333,
      upiTransactionId: 'UTR-001',
      screenshotStoragePath: alternateProofPath,
    },
  },
});

await expectError('already-exists', {
  auth: { uid: 'firebase-parent-a' },
  data: {
    operation: 'SubmitFeePaymentProof',
    input: {
      submissionId: 'submission-c',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'ACADEMIC',
      amountClaimed: 333,
      upiTransactionId: 'UTR-002',
      screenshotStoragePath: duplicateProofPath,
    },
  },
});

activeCaller = {
  id: 'parent-b',
  role: 'parent',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
await expectError('permission-denied', {
  auth: { uid: 'firebase-parent-b' },
  data: {
    operation: 'GetFeePaymentSubmission',
    input: { submissionId: 'submission-a' },
  },
});

activeCaller = {
  id: 'user-accountant-b',
  role: 'accountant',
  branch_id: 'branch-b',
  organization_id: 'org-a',
};
await expectError('permission-denied', {
  auth: { uid: 'firebase-accountant-b' },
  data: {
    operation: 'ReviewFeePaymentSubmission',
    input: {
      submissionId: 'submission-a',
      action: 'confirm',
    },
  },
});

activeCaller = {
  id: 'user-accountant-a',
  role: 'accountant',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
await expectError('invalid-argument', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'ReviewFeePaymentSubmission',
    input: {
      submissionId: 'submission-a',
      action: 'reject',
    },
  },
});

queries.length = 0;
const confirmedProof = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'ReviewFeePaymentSubmission',
    input: {
      submissionId: 'submission-a',
      action: 'confirm',
    },
  },
});
assert.equal(confirmedProof.status, 'confirmed');
assert.equal(queries.filter((q) => q.sql.includes('insert into fee_ledger_entries')).length, 1);
const proofLedger = queries.find((q) => q.sql.includes('insert into fee_ledger_entries'));
assert.equal(proofLedger.params[4], 'PAYMENT');
assert.equal(proofLedger.params[6], 'fee_payment_submissions');
assert.equal(proofLedger.params[7], 'submission-a');
assert.equal(proofLedger.params[8], -333);

const secondConfirm = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'ReviewFeePaymentSubmission',
    input: {
      submissionId: 'submission-a',
      action: 'confirm',
    },
  },
});
assert.equal(secondConfirm.status, 'already_confirmed');
assert.equal(queries.filter((q) => q.sql.includes('insert into fee_ledger_entries')).length, 1);

resetPaymentProofState();
activeCaller = {
  id: 'parent-a',
  role: 'parent',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
await handler({
  auth: { uid: 'firebase-parent-a' },
  data: {
    operation: 'SubmitFeePaymentProof',
    input: {
      submissionId: 'submission-a',
      studentId: 'student-a',
      academicYearId: 'ay-branch-a',
      feeCategory: 'ACADEMIC',
      amountClaimed: 333,
      upiTransactionId: 'UTR-003',
      screenshotStoragePath: proofPath,
    },
  },
});
activeCaller = {
  id: 'user-accountant-a',
  role: 'accountant',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
queries.length = 0;
const rejectedProof = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'ReviewFeePaymentSubmission',
    input: {
      submissionId: 'submission-a',
      action: 'reject',
      rejectionReason: 'Screenshot does not show the UTR.',
    },
  },
});
assert.equal(rejectedProof.status, 'rejected');
assert(!queries.some((q) => q.sql.includes('insert into fee_ledger_entries')));
assert(queries.some((q) => q.sql.includes('insert into notifications')));
const rejectedList = await handler({
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'ListRejectedFeePaymentSubmissions',
    input: {
      branchId: 'branch-a',
      academicYearId: 'ay-branch-a',
    },
  },
});
assert.equal(rejectedList.feePaymentSubmissions.length, 1);
assert.equal(rejectedList.feePaymentSubmissions[0].rejectionReason, 'Screenshot does not show the UTR.');

await expectError('permission-denied', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});

activeCaller = {
  id: 'user-principal-a',
  role: 'principal',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

queries.length = 0;
carryForwardRows = [{
  id: 'student-opening',
  organization_id: 'org-a',
  branch_id: 'branch-a',
  status: 'active',
  fee_category: 'ACADEMIC',
  balance: 500,
}];
carryForwardDisputedStudents = new Set();
carryForwardTrackingKeys = new Set();
const firstCarryForward = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert.equal(firstCarryForward.report.processed_opening_balance.length, 1);
assert.equal(firstCarryForward.report.processed_opening_balance[0].entryType, 'OPENING_BALANCE');
assert.equal(queries.filter((q) => q.sql.includes('insert into fee_ledger_entries') && q.params[4] === 'OPENING_BALANCE').length, 1);

const duplicateCarryForward = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert.equal(duplicateCarryForward.report.already_carried_forward.length, 1);
assert.equal(queries.filter((q) => q.sql.includes('insert into fee_ledger_entries') && q.params[4] === 'OPENING_BALANCE').length, 1);

queries.length = 0;
carryForwardRows = [{
  id: 'student-transferred',
  organization_id: 'org-a',
  branch_id: 'branch-b',
  status: 'transferred',
  fee_category: 'ACADEMIC',
  balance: 600,
}];
carryForwardTrackingKeys = new Set();
const transferredCarryForward = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert.equal(transferredCarryForward.report.skipped_not_enrolled.length, 1);
assert.equal(
  transferredCarryForward.report.skipped_not_enrolled[0].reason,
  'student_current_branch_differs_from_source_branch',
);
assert(!queries.some((q) => q.sql.includes('insert into fee_ledger_entries')));

queries.length = 0;
carryForwardRows = [{
  id: 'student-disputed',
  organization_id: 'org-a',
  branch_id: 'branch-a',
  status: 'active',
  fee_category: 'ACADEMIC',
  balance: 700,
}];
carryForwardDisputedStudents = new Set(['student-disputed']);
carryForwardTrackingKeys = new Set();
await expectError('failed-precondition', {
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'student',
      studentId: 'student-disputed',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert(!queries.some((q) => q.sql.includes('insert into fee_ledger_entries')));

const bulkDisputeCarryForward = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert.equal(bulkDisputeCarryForward.report.blocked_dispute.length, 1);

queries.length = 0;
carryForwardRows = [{
  id: 'student-credit',
  organization_id: 'org-a',
  branch_id: 'branch-a',
  status: 'active',
  fee_category: 'ACADEMIC',
  balance: -1200,
}];
carryForwardDisputedStudents = new Set();
carryForwardTrackingKeys = new Set();
const creditCarryForward = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      mode: 'bulk_branch',
      sourceAcademicYearId: 'ay-source',
      targetAcademicYearId: 'ay-target',
    },
  },
});
assert.equal(creditCarryForward.report.processed_prior_credit.length, 1);
const priorCreditLedger = queries.find((q) => q.sql.includes('insert into fee_ledger_entries') && q.params[4] === 'PRIOR_CREDIT');
assert(priorCreditLedger, 'credit carry-forward should append a PRIOR_CREDIT ledger entry');
assert.equal(priorCreditLedger.params[8], -1200);
assert(JSON.parse(priorCreditLedger.params[11]).treatment === 'visible_prior_credit_not_auto_applied');

const mutations = readFileSync(new URL('../dataconnect/mutations/mutations.gql', import.meta.url), 'utf8');
const guardedOnlyOperations = [
  'CreateFeeConfig',
  'CreateFeeStructure',
  'CreateFeeComponent',
  'CreateFeeGradeMapping',
  'CreateFeeInstallment',
  'CreateFeeDiscount',
  'CreateStudentFeeAssignment',
  'CreateBranchFeeSetting',
  'UpdateBranchFeeSetting',
  'CreateNonAcademicFeeItem',
  'CreateNonAcademicFeeAssignment',
  'UpdateNonAcademicFeeAssignmentStatus',
  'RecordFeePayment',
  'RecordFeePaymentWithReceipt',
  'MarkFeeReceiptDownloaded',
  'CreateFeeReminder',
  'CreateAcademicFeeEntry',
  'UpdateAcademicFeeEntryStatus',
  'GenerateFeeOpeningBalances',
  'SubmitFeePaymentProof',
  'ReviewFeePaymentSubmission',
  'GetFeePaymentSubmission',
  'ListRejectedFeePaymentSubmissions',
  'CreateStudent',
  'UpdateStudent',
  'CreateStudentLanguageSelection',
  'UpdateStudentLanguageSelection',
  'DeleteStudentLanguageSelection',
  'PromoteStudent',
  'TransferStudent',
  'PassoutStudent',
  'CreateStaffRecord',
  'UpdateUser',
  'UpdateStaffRecord',
  'DeactivateUser',
  'RecordAttendance',
  'UpdateAttendance',
  'RecordLeaveAttendance',
  'UpdateLeaveAttendance',
  'SetAttendanceMode',
  'RecordPeriodAttendance',
  'UpdatePeriodAttendance',
  'CreateLeaveRequest',
  'UpdateLeaveRequestStatus',
];
for (const operation of guardedOnlyOperations) {
  assert(
    !new RegExp(`mutation\\s+${operation}\\s*\\(`).test(mutations),
    `${operation} should not remain callable as a direct Data Connect mutation`,
  );
}
assert(!/feeLedgerEntry_(update|delete)/.test(mutations));

const guardedSetup = readFileSync(new URL('../functions/guarded_setup.js', import.meta.url), 'utf8');
assert(!/update\s+fee_ledger_entries/i.test(guardedSetup));
assert(!/delete\s+from\s+fee_ledger_entries/i.test(guardedSetup));

assert(!existsSync(new URL('../web/src/services/dataconnect.ts', import.meta.url)), 'Retired web facade must not return');
assert(!existsSync(new URL('../mobile/lib/services/dataconnect_service/dataconnect_service.dart', import.meta.url)), 'Retired mobile facade must not return');
const webFacade = readFileSync(new URL('../web/src/services/feeApi.ts', import.meta.url), 'utf8');
const mobileFacade = readFileSync(new URL('../mobile/lib/services/neon_api.dart', import.meta.url), 'utf8');
const lowerCamel = (value) => value[0].toLowerCase() + value.slice(1);
for (const operation of guardedOnlyOperations) {
  const method = lowerCamel(operation);
  assert(
    !new RegExp(`generated\\.${method}\\s*\\(`).test(webFacade),
    `${operation} should not be called through the generated web SDK`,
  );
  assert(
    !new RegExp(`_connector\\s*\\.\\s*${method}\\s*\\(`).test(mobileFacade),
    `${operation} should not be called through the generated mobile SDK`,
  );
}

const invariants = readFileSync(new URL('../dataconnect/sql/phase2_fee_invariants.sql', import.meta.url), 'utf8');
for (const tableName of ['fee_configs', 'fee_structures', 'fee_payments', 'fee_receipts', 'fee_ledger_entries']) {
  assert(invariants.includes(`${tableName}_fee_category_check`), `${tableName} should enforce fee_category in Postgres`);
}
assert(invariants.includes('fee_ledger_entries_entry_type_check'));
assert(invariants.includes("'PRIOR_CREDIT'"));
assert(invariants.includes('fee_payment_submissions_status_check'));
assert(invariants.includes('fee_payment_submission_utr_uidx'));
assert(invariants.includes('fee_payment_submission_hash_uidx'));
assert(invariants.includes('prevent_fee_ledger_entries_update'));
assert(invariants.includes('prevent_fee_ledger_entries_delete'));
assert(/raise exception 'fee_ledger_entries is append-only'/i.test(invariants));

const schema = readFileSync(new URL('../dataconnect/schema/schema.gql', import.meta.url), 'utf8');
assert(schema.includes('type FeePaymentSubmission'));
assert(schema.includes('fee_payment_submission_utr_uidx'));
assert(schema.includes('fee_payment_submission_hash_uidx'));
assert(!schema.includes('PaymentGatewayWebhookEvent'));
assert(!schema.includes('PaymentGatewayReconciliation'));

const functionsIndex = readFileSync(new URL('../functions/index.js', import.meta.url), 'utf8');
assert(!functionsIndex.includes('FEE_GATEWAY_WEBHOOK_SECRET'));
assert(!functionsIndex.includes('feeGatewayWebhook'));
assert(functionsIndex.includes('Firebase Functions deployment is retired'));
assert(!guardedSetup.includes('payment_gateway_reconciliations'));

const routes = readFileSync(new URL('../server/neon-api/src/fee_payment_submission_routes.js', import.meta.url), 'utf8');
assert(routes.includes('verifyAccessToken'));
assert(routes.includes('FilesystemPaymentProofStorage'));
assert(!routes.includes('firebase'));
const migration = readFileSync(new URL('../server/neon-api/migrations/002_phase2_fee_invariants.sql', import.meta.url), 'utf8');
assert(migration.includes('prevent_fee_ledger_entries_update'));
assert(migration.includes('prevent_fee_ledger_entries_delete'));
const rootPackage = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
assert.equal(rootPackage.scripts['neon:migrate'], 'node scripts/apply-neon-migrations.mjs');
assert(!Object.keys(rootPackage.scripts).some((name) => name.includes('dataconnect')));
assert.equal(rootPackage.scripts.deploy, 'node scripts/deploy-not-configured.mjs');

console.log('Phase 2 fee ledger regression checks passed.');
