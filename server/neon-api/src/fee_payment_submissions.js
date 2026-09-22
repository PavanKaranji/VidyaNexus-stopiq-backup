const {randomUUID} = require('crypto');
const {ApiError} = require('./errors');
const {loadCallerContext, normalizeRole} = require('./caller_context');
const {
  FilesystemPaymentProofStorage,
  assertImageUpload,
  paymentProofStorageKey,
  sha256,
} = require('./payment_proof_storage');

const FEE_CATEGORIES = new Set(['ACADEMIC', 'NON_ACADEMIC']);
const STAFF_REVIEW_ROLES = new Set(['principal', 'administrator', 'accountant']);
const LIST_STATUSES = new Set(['pending', 'rejected', 'confirmed', 'cancelled']);

function required(input, field) {
  const value = String(input?.[field] ?? '').trim();
  if (!value) throw new ApiError('invalid-argument', `${field} is required.`);
  return value;
}

function optional(input, field) {
  const value = input?.[field];
  if (value === null || value === undefined || value === '') return null;
  return String(value).trim();
}

function amount(input, field) {
  const value = Number(input?.[field]);
  if (!Number.isFinite(value) || value <= 0) {
    throw new ApiError('invalid-argument', `${field} must be greater than zero.`);
  }
  return value;
}

function feeCategory(input) {
  const raw = required(input, 'feeCategory').replace(/-/g, '_').toUpperCase();
  const normalized = raw === 'NONACADEMIC' ? 'NON_ACADEMIC' : raw;
  if (!FEE_CATEGORIES.has(normalized)) {
    throw new ApiError('invalid-argument', 'feeCategory must be ACADEMIC or NON_ACADEMIC.');
  }
  return normalized;
}

function upiTransactionId(input) {
  const value = required(input, 'upiTransactionId').replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z0-9.-]{6,64}$/.test(value)) {
    throw new ApiError('invalid-argument', 'upiTransactionId must be a valid UPI transaction ID or UTR.');
  }
  return value;
}

function metadata(value) {
  return JSON.stringify(value);
}

function key(id) {
  return {id};
}

async function callerFor(client, auth) {
  const caller = await loadCallerContext(client, auth);
  if (!caller) {
    throw new ApiError('permission-denied', 'The signed-in user is not provisioned in Vidya Nexus.');
  }
  return caller;
}

function sameBranch(caller, branchId) {
  return Boolean(caller.branch_id) && caller.branch_id === branchId;
}

function parentOnly(caller) {
  if (normalizeRole(caller.role) !== 'parent') {
    throw new ApiError('permission-denied', 'Only a linked parent can submit payment proof.');
  }
}

function branchFeeReviewer(caller, branchId) {
  const role = normalizeRole(caller.role);
  if (STAFF_REVIEW_ROLES.has(role) && sameBranch(caller, branchId)) return;
  throw new ApiError('permission-denied', 'Only same-branch fee staff can review payment submissions.');
}

function assertLinkedParent(caller, student) {
  if (student.parent_id !== caller.id) {
    throw new ApiError('permission-denied', 'Parents can submit payment proof only for their linked student.');
  }
}

async function rowById(client, table, id, fields = 'id') {
  const result = await client.query(
    `select ${fields} from ${table} where id = $1::uuid limit 1`,
    [id],
  );
  if (!result.rows[0]) throw new ApiError('not-found', `${table} record not found.`);
  return result.rows[0];
}

const studentById = (client, id) => rowById(
  client,
  'students',
  id,
  'id, organization_id, branch_id, class_id, parent_id, status',
);

async function academicYearInBranch(client, academicYearId, branchId) {
  const ay = await rowById(client, 'academic_years', academicYearId, 'id, organization_id, branch_id');
  if (ay.branch_id !== branchId) {
    throw new ApiError('permission-denied', 'Academic year belongs to another branch.');
  }
  return ay;
}

async function validatePaymentReference(client, student, ay, input) {
  const academicFeeEntryId = optional(input, 'academicFeeEntryId');
  const nonAcademicFeeAssignmentId = optional(input, 'nonAcademicFeeAssignmentId');
  if (academicFeeEntryId && nonAcademicFeeAssignmentId) {
    throw new ApiError('invalid-argument', 'Submit either academicFeeEntryId or nonAcademicFeeAssignmentId, not both.');
  }
  if (academicFeeEntryId) {
    const entry = await rowById(
      client,
      'academic_fee_entries',
      academicFeeEntryId,
      'id, organization_id, branch_id, academic_year_id, student_id',
    );
    if (entry.branch_id !== student.branch_id || entry.student_id !== student.id || entry.academic_year_id !== ay.id) {
      throw new ApiError('permission-denied', 'Academic fee entry does not belong to this student and academic year.');
    }
    return {academicFeeEntryId: entry.id, nonAcademicFeeAssignmentId: null};
  }
  if (nonAcademicFeeAssignmentId) {
    const result = await client.query(
      `
        select
          a.id,
          a.student_id,
          item.organization_id,
          item.branch_id
        from non_academic_fee_assignments a
        join non_academic_fee_items item
          on item.id = a.non_academic_fee_item_id
        where a.id = $1::uuid
        limit 1
      `,
      [nonAcademicFeeAssignmentId],
    );
    const assignment = result.rows[0];
    if (!assignment) throw new ApiError('not-found', 'Non-academic fee assignment not found.');
    if (assignment.branch_id !== student.branch_id || assignment.student_id !== student.id) {
      throw new ApiError('permission-denied', 'Non-academic fee assignment does not belong to this student.');
    }
    return {academicFeeEntryId: null, nonAcademicFeeAssignmentId: assignment.id};
  }
  return {academicFeeEntryId: null, nonAcademicFeeAssignmentId: null};
}

async function assertNoDuplicateProof(client, {organizationId, branchId, upiTransactionId: utr, screenshotSha256}) {
  const result = await client.query(
    `
      select reason
      from (
        select 'upi_transaction_id' as reason
        from fee_payment_submissions
        where organization_id = $1::uuid
          and branch_id = $2::uuid
          and upi_transaction_id = $3
        union all
        select 'screenshot_sha256' as reason
        from fee_payment_submissions
        where organization_id = $1::uuid
          and branch_id = $2::uuid
          and screenshot_sha256 = $4
      ) duplicate
      limit 1
    `,
    [organizationId, branchId, utr, screenshotSha256],
  );
  if (result.rows[0]) {
    throw new ApiError('already-exists', `Duplicate payment proof ${result.rows[0].reason}.`);
  }
}

function serializeSubmission(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    academicYearId: row.academic_year_id,
    studentId: row.student_id,
    feeCategory: row.fee_category,
    academicFeeEntryId: row.academic_fee_entry_id ?? null,
    nonAcademicFeeAssignmentId: row.non_academic_fee_assignment_id ?? null,
    amountClaimed: Number(row.amount_claimed),
    upiTransactionId: row.upi_transaction_id,
    storageProvider: row.storage_provider,
    storageKey: row.storage_key,
    screenshotStoragePath: row.screenshot_storage_path,
    screenshotSha256: row.screenshot_sha256,
    submittedBy: row.submitted_by,
    status: row.status,
    rejectionReason: row.rejection_reason ?? null,
    reviewedBy: row.reviewed_by ?? null,
    reviewedAt: row.reviewed_at ?? null,
    confirmedFeePaymentId: row.confirmed_fee_payment_id ?? null,
    confirmedLedgerEntryId: row.confirmed_ledger_entry_id ?? null,
    submittedAt: row.submitted_at,
    updatedAt: row.updated_at,
  };
}

const SUBMISSION_FIELDS = `
  id,
  organization_id,
  branch_id,
  academic_year_id,
  student_id,
  fee_category,
  academic_fee_entry_id,
  non_academic_fee_assignment_id,
  amount_claimed,
  upi_transaction_id,
  storage_provider,
  storage_key,
  screenshot_storage_path,
  screenshot_sha256,
  submitted_by,
  status,
  rejection_reason,
  reviewed_by,
  reviewed_at,
  confirmed_fee_payment_id,
  confirmed_ledger_entry_id,
  submitted_at,
  updated_at
`;

async function paymentSubmission(client, submissionId, lock = false) {
  const result = await client.query(
    `
      select ${SUBMISSION_FIELDS}
      from fee_payment_submissions
      where id = $1::uuid
      ${lock ? 'for update' : ''}
    `,
    [submissionId],
  );
  if (!result.rows[0]) throw new ApiError('not-found', 'Payment proof submission not found.');
  return result.rows[0];
}

function assertSubmissionReadAccess(caller, row) {
  if (normalizeRole(caller.role) === 'parent') {
    if (row.submitted_by === caller.id) return;
    throw new ApiError('permission-denied', 'Parents can view only their own payment submissions.');
  }
  branchFeeReviewer(caller, row.branch_id);
}

async function insertFeeLedgerEntry(client, {
  organizationId,
  branchId,
  academicYearId,
  studentId,
  entryType,
  feeCategory: category,
  sourceTable,
  sourceId,
  amountDelta,
  occurredAt = new Date().toISOString(),
  memo = null,
  metadata: entryMetadata = null,
  createdBy,
}) {
  const result = await client.query(
    `
      insert into fee_ledger_entries (
        organization_id,
        branch_id,
        academic_year_id,
        student_id,
        entry_type,
        fee_category,
        source_table,
        source_id,
        amount_delta,
        occurred_at,
        memo,
        metadata,
        created_by,
        created_at
      ) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, $6, $7, $8::uuid, $9, $10::timestamptz, $11, $12, $13::uuid, now())
      returning id
    `,
    [
      organizationId,
      branchId,
      academicYearId,
      studentId,
      entryType,
      category,
      sourceTable,
      sourceId,
      amountDelta,
      occurredAt,
      memo,
      entryMetadata,
      createdBy,
    ],
  );
  return key(result.rows[0].id);
}

async function createPaymentSubmission({client, auth, input, file, storage = new FilesystemPaymentProofStorage()}) {
  const caller = await callerFor(client, auth);
  parentOnly(caller);
  assertImageUpload(file);

  const submissionId = randomUUID();
  const st = await studentById(client, required(input, 'studentId'));
  assertLinkedParent(caller, st);
  const ay = await academicYearInBranch(client, required(input, 'academicYearId'), st.branch_id);
  const category = feeCategory(input);
  const amountClaimed = amount(input, 'amountClaimed');
  const utr = upiTransactionId(input);
  const reference = await validatePaymentReference(client, st, ay, input);
  const screenshotSha256 = sha256(file.buffer);

  await assertNoDuplicateProof(client, {
    organizationId: st.organization_id,
    branchId: st.branch_id,
    upiTransactionId: utr,
    screenshotSha256,
  });

  const storageKey = paymentProofStorageKey({
    organizationId: st.organization_id,
    branchId: st.branch_id,
    academicYearId: ay.id,
    studentId: st.id,
    submissionId,
  }, file);

  await storage.put(storageKey, file.buffer);
  try {
    const result = await client.query(
      `
        insert into fee_payment_submissions (
          id,
          organization_id,
          branch_id,
          academic_year_id,
          student_id,
          fee_category,
          academic_fee_entry_id,
          non_academic_fee_assignment_id,
          amount_claimed,
          upi_transaction_id,
          storage_provider,
          storage_key,
          screenshot_storage_path,
          screenshot_sha256,
          submitted_by,
          status,
          submitted_at,
          updated_at
        ) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6, $7::uuid, $8::uuid, $9, $10, $11, $12, $12, $13, $14::uuid, 'pending', now(), now())
        returning ${SUBMISSION_FIELDS}
      `,
      [
        submissionId,
        st.organization_id,
        st.branch_id,
        ay.id,
        st.id,
        category,
        reference.academicFeeEntryId,
        reference.nonAcademicFeeAssignmentId,
        amountClaimed,
        utr,
        storage.provider,
        storageKey,
        screenshotSha256,
        caller.id,
      ],
    );
    return {feePaymentSubmission: serializeSubmission(result.rows[0])};
  } catch (error) {
    await storage.delete(storageKey);
    if (String(error.code) === '23505' || /duplicate key/i.test(String(error.message))) {
      throw new ApiError('already-exists', 'This UPI transaction or screenshot has already been submitted.');
    }
    throw error;
  }
}

async function getPaymentSubmission({client, auth, submissionId}) {
  const caller = await callerFor(client, auth);
  const row = await paymentSubmission(client, submissionId);
  assertSubmissionReadAccess(caller, row);
  return {feePaymentSubmission: serializeSubmission(row)};
}

async function listPaymentSubmissions({client, auth, query = {}}) {
  const caller = await callerFor(client, auth);
  const role = normalizeRole(caller.role);
  if (role === 'parent') {
    const result = await client.query(
      `
        select ${SUBMISSION_FIELDS}
        from fee_payment_submissions
        where submitted_by = $1::uuid
          and ($2::uuid is null or student_id = $2::uuid)
          and ($3::uuid is null or academic_year_id = $3::uuid)
        order by submitted_at desc
        limit 500
      `,
      [caller.id, optional(query, 'studentId'), optional(query, 'academicYearId')],
    );
    return {feePaymentSubmissions: result.rows.map(serializeSubmission)};
  }

  const branchId = required(query, 'branchId');
  branchFeeReviewer(caller, branchId);
  const statuses = String(query.statuses ?? query.status ?? 'pending,rejected')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  if (!statuses.length || statuses.some((status) => !LIST_STATUSES.has(status))) {
    throw new ApiError('invalid-argument', 'statuses must contain valid payment submission statuses.');
  }
  const result = await client.query(
    `
      select ${SUBMISSION_FIELDS}
      from fee_payment_submissions
      where branch_id = $1::uuid
        and status = any($2::text[])
        and ($3::uuid is null or academic_year_id = $3::uuid)
      order by submitted_at desc
      limit 500
    `,
    [branchId, statuses, optional(query, 'academicYearId')],
  );
  return {feePaymentSubmissions: result.rows.map(serializeSubmission)};
}

async function notifyRejectedPaymentSubmission(client, caller, row, reason) {
  await client.query(
    `
      insert into notifications (
        organization_id,
        branch_id,
        user_id,
        title,
        message,
        type,
        student_id,
        click_action,
        metadata,
        is_read,
        created_by,
        created_at,
        updated_at
      ) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, 'fee_payment_submission_rejected', $6::uuid, $7, $8, false, $9::uuid, now(), now())
    `,
    [
      row.organization_id,
      row.branch_id,
      row.submitted_by,
      'Payment proof rejected',
      `Your payment proof was rejected: ${reason}`,
      row.student_id,
      'fees',
      metadata({submissionId: row.id, reason}),
      caller.id,
    ],
  );
}

async function confirmPaymentSubmission({client, auth, submissionId}) {
  const caller = await callerFor(client, auth);
  await client.query('begin');
  try {
    const row = await paymentSubmission(client, submissionId, true);
    branchFeeReviewer(caller, row.branch_id);
    if (row.status === 'confirmed') {
      await client.query('commit');
      return {
        feePaymentSubmission: serializeSubmission(row),
        feePayment: row.confirmed_fee_payment_id ? key(row.confirmed_fee_payment_id) : null,
        feeLedgerEntry: row.confirmed_ledger_entry_id ? key(row.confirmed_ledger_entry_id) : null,
        status: 'already_confirmed',
      };
    }
    if (row.status !== 'pending') {
      throw new ApiError('failed-precondition', 'Only pending payment submissions can be confirmed.');
    }

    const payment = await client.query(
      `
        insert into fee_payments (
          student_id,
          academic_year_id,
          fee_category,
          amount_paid,
          payment_date,
          payment_mode,
          reference
        ) values ($1::uuid, $2::uuid, $3, $4, current_date, 'upi_proof', $5)
        returning id
      `,
      [row.student_id, row.academic_year_id, row.fee_category, Number(row.amount_claimed), row.upi_transaction_id],
    );
    const paymentId = payment.rows[0].id;
    const ledger = await insertFeeLedgerEntry(client, {
      organizationId: row.organization_id,
      branchId: row.branch_id,
      academicYearId: row.academic_year_id,
      studentId: row.student_id,
      entryType: 'PAYMENT',
      feeCategory: row.fee_category,
      sourceTable: 'fee_payment_submissions',
      sourceId: row.id,
      amountDelta: -Number(row.amount_claimed),
      memo: 'UPI payment proof confirmed.',
      metadata: metadata({
        paymentSubmissionId: row.id,
        upiTransactionId: row.upi_transaction_id,
        storageProvider: row.storage_provider,
        storageKey: row.storage_key,
        screenshotSha256: row.screenshot_sha256,
        academicFeeEntryId: row.academic_fee_entry_id,
        nonAcademicFeeAssignmentId: row.non_academic_fee_assignment_id,
      }),
      createdBy: caller.id,
    });
    const updated = await client.query(
      `
        update fee_payment_submissions
        set status = 'confirmed',
            reviewed_by = $2::uuid,
            reviewed_at = now(),
            confirmed_fee_payment_id = $3::uuid,
            confirmed_ledger_entry_id = $4::uuid,
            updated_at = now()
        where id = $1::uuid
        returning ${SUBMISSION_FIELDS}
      `,
      [row.id, caller.id, paymentId, ledger.id],
    );
    await client.query('commit');
    return {
      feePaymentSubmission: serializeSubmission(updated.rows[0]),
      feePayment: key(paymentId),
      feeLedgerEntry: ledger,
      status: 'confirmed',
    };
  } catch (error) {
    await client.query('rollback');
    throw error;
  }
}

async function rejectPaymentSubmission({client, auth, submissionId, rejectionReason}) {
  const caller = await callerFor(client, auth);
  const reason = required({rejectionReason}, 'rejectionReason');
  await client.query('begin');
  try {
    const row = await paymentSubmission(client, submissionId, true);
    branchFeeReviewer(caller, row.branch_id);
    if (row.status !== 'pending') {
      throw new ApiError('failed-precondition', 'Only pending payment submissions can be rejected.');
    }
    const updated = await client.query(
      `
        update fee_payment_submissions
        set status = 'rejected',
            rejection_reason = $2,
            reviewed_by = $3::uuid,
            reviewed_at = now(),
            updated_at = now()
        where id = $1::uuid
        returning ${SUBMISSION_FIELDS}
      `,
      [row.id, reason, caller.id],
    );
    await notifyRejectedPaymentSubmission(client, caller, row, reason);
    await client.query('commit');
    return {feePaymentSubmission: serializeSubmission(updated.rows[0]), status: 'rejected'};
  } catch (error) {
    await client.query('rollback');
    throw error;
  }
}

module.exports = {
  createPaymentSubmission,
  getPaymentSubmission,
  listPaymentSubmissions,
  confirmPaymentSubmission,
  rejectPaymentSubmission,
  paymentSubmission,
};
