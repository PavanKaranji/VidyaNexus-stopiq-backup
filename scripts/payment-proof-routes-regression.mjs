import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

process.env.NODE_ENV = 'test';

const require = createRequire(import.meta.url);
const {
  createPaymentSubmission,
  getPaymentSubmission,
  listPaymentSubmissions,
  confirmPaymentSubmission,
  rejectPaymentSubmission,
} = require('../server/neon-api/src/fee_payment_submissions');
const {sha256} = require('../server/neon-api/src/payment_proof_storage');
const {ApiError} = require('../server/neon-api/src/errors');

const ORG_A = '00000000-0000-4000-8000-000000000001';
const BRANCH_A = '00000000-0000-4000-8000-000000000002';
const BRANCH_B = '00000000-0000-4000-8000-000000000003';
const AY_A = '00000000-0000-4000-8000-000000000004';
const STUDENT_A = '00000000-0000-4000-8000-000000000005';
const PARENT_A = '00000000-0000-4000-8000-000000000006';
const PARENT_B = '00000000-0000-4000-8000-000000000007';
const ACCOUNTANT_A = '00000000-0000-4000-8000-000000000008';
const ACCOUNTANT_B = '00000000-0000-4000-8000-000000000009';

function clone(row) {
  return row ? {...row} : row;
}

class FakeStorage {
  constructor() {
    this.provider = 'filesystem';
    this.puts = [];
    this.deletes = [];
    this.files = new Map();
  }

  async put(key, buffer) {
    this.puts.push(key);
    this.files.set(key, Buffer.from(buffer));
  }

  async delete(key) {
    this.deletes.push(key);
    this.files.delete(key);
  }
}

class FakeClient {
  constructor() {
    this.ledgerEntries = [];
    this.feePayments = [];
    this.notifications = [];
    this.paymentSubmissions = new Map();
    this.queries = [];
    this.locks = new Map();
    this.heldLocks = [];
    this.users = new Map([
      [PARENT_A, {id: PARENT_A, role: 'parent', organization_id: ORG_A, branch_id: BRANCH_A, organization_is_active: true, branch_is_active: true}],
      [PARENT_B, {id: PARENT_B, role: 'parent', organization_id: ORG_A, branch_id: BRANCH_A, organization_is_active: true, branch_is_active: true}],
      [ACCOUNTANT_A, {id: ACCOUNTANT_A, role: 'accountant', organization_id: ORG_A, branch_id: BRANCH_A, organization_is_active: true, branch_is_active: true}],
      [ACCOUNTANT_B, {id: ACCOUNTANT_B, role: 'accountant', organization_id: ORG_A, branch_id: BRANCH_B, organization_is_active: true, branch_is_active: true}],
    ]);
    this.student = {
      id: STUDENT_A,
      organization_id: ORG_A,
      branch_id: BRANCH_A,
      class_id: 'class-a',
      parent_id: PARENT_A,
      status: 'active',
    };
    this.academicYear = {id: AY_A, organization_id: ORG_A, branch_id: BRANCH_A};
  }

  async query(sql, params = []) {
    const text = sql.replace(/\s+/g, ' ').trim().toLowerCase();
    this.queries.push({sql: text, params});

    if (text === 'begin') return {rows: [], rowCount: 0};
    if (text === 'commit' || text === 'rollback') {
      for (const release of this.heldLocks.splice(0)) release();
      return {rows: [], rowCount: 0};
    }

    if (text.includes('from users') && (text.includes('where id = $1::uuid') || text.includes('where u.id = $1::uuid'))) {
      const user = this.users.get(params[0]);
      return {rows: user ? [clone(user)] : [], rowCount: user ? 1 : 0};
    }

    if (text.includes('from students') && text.includes('where id = $1::uuid')) {
      return {rows: params[0] === STUDENT_A ? [clone(this.student)] : [], rowCount: params[0] === STUDENT_A ? 1 : 0};
    }

    if (text.includes('from academic_years') && text.includes('where id = $1::uuid')) {
      return {rows: params[0] === AY_A ? [clone(this.academicYear)] : [], rowCount: params[0] === AY_A ? 1 : 0};
    }

    if (text.includes('select reason') && text.includes('from fee_payment_submissions') && text.includes('union all')) {
      const duplicate = [...this.paymentSubmissions.values()].find(
        (row) => row.organization_id === params[0] &&
          row.branch_id === params[1] &&
          (row.upi_transaction_id === params[2] || row.screenshot_sha256 === params[3]),
      );
      if (!duplicate) return {rows: [], rowCount: 0};
      const reason = duplicate.upi_transaction_id === params[2] ? 'upi_transaction_id' : 'screenshot_sha256';
      return {rows: [{reason}], rowCount: 1};
    }

    if (text.includes('insert into fee_payment_submissions')) {
      const duplicate = [...this.paymentSubmissions.values()].find(
        (row) => row.organization_id === params[1] &&
          row.branch_id === params[2] &&
          (row.upi_transaction_id === params[9] || row.screenshot_sha256 === params[12]),
      );
      if (duplicate) {
        const error = new Error('duplicate key value violates unique constraint');
        error.code = '23505';
        throw error;
      }
      const now = new Date().toISOString();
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
        storage_provider: params[10],
        storage_key: params[11],
        screenshot_storage_path: params[11],
        screenshot_sha256: params[12],
        submitted_by: params[13],
        status: 'pending',
        rejection_reason: null,
        reviewed_by: null,
        reviewed_at: null,
        confirmed_fee_payment_id: null,
        confirmed_ledger_entry_id: null,
        submitted_at: now,
        updated_at: now,
      };
      this.paymentSubmissions.set(row.id, row);
      return {rows: [clone(row)], rowCount: 1};
    }

    if (text.includes('from fee_payment_submissions') && text.includes('where id = $1::uuid')) {
      if (text.includes('for update')) {
        const prior = this.locks.get(params[0]);
        if (prior) await prior;
        let release;
        this.locks.set(params[0], new Promise((resolve) => {
          release = () => {
            if (this.locks.get(params[0])) this.locks.delete(params[0]);
            resolve();
          };
        }));
        this.heldLocks.push(release);
      }
      const row = this.paymentSubmissions.get(params[0]);
      return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
    }

    if (text.includes('from fee_payment_submissions') && text.includes('where submitted_by = $1::uuid')) {
      const rows = [...this.paymentSubmissions.values()].filter((row) => row.submitted_by === params[0]);
      return {rows: rows.map(clone), rowCount: rows.length};
    }

    if (text.includes('from fee_payment_submissions') && text.includes('where branch_id = $1::uuid')) {
      const rows = [...this.paymentSubmissions.values()]
        .filter((row) => row.branch_id === params[0] && params[1].includes(row.status));
      return {rows: rows.map(clone), rowCount: rows.length};
    }

    if (text.includes('insert into fee_payments')) {
      const row = {id: `payment-${this.feePayments.length + 1}`};
      this.feePayments.push({id: row.id, params});
      return {rows: [row], rowCount: 1};
    }

    if (text.includes('insert into fee_ledger_entries')) {
      const row = {id: `ledger-${this.ledgerEntries.length + 1}`};
      this.ledgerEntries.push({id: row.id, params});
      return {rows: [row], rowCount: 1};
    }

    if (text.includes("update fee_payment_submissions set status = 'confirmed'")) {
      const row = this.paymentSubmissions.get(params[0]);
      row.status = 'confirmed';
      row.reviewed_by = params[1];
      row.reviewed_at = new Date().toISOString();
      row.confirmed_fee_payment_id = params[2];
      row.confirmed_ledger_entry_id = params[3];
      row.updated_at = new Date().toISOString();
      return {rows: [clone(row)], rowCount: 1};
    }

    if (text.includes("update fee_payment_submissions set status = 'rejected'")) {
      const row = this.paymentSubmissions.get(params[0]);
      row.status = 'rejected';
      row.rejection_reason = params[1];
      row.reviewed_by = params[2];
      row.reviewed_at = new Date().toISOString();
      row.updated_at = new Date().toISOString();
      return {rows: [clone(row)], rowCount: 1};
    }

    if (text.includes('insert into notifications')) {
      this.notifications.push(params);
      return {rows: [], rowCount: 1};
    }

    throw new Error(`Unexpected SQL: ${sql}`);
  }
}

function imageFile(contents = 'payment proof') {
  return {
    buffer: Buffer.from(contents),
    mimetype: 'image/png',
    originalname: 'proof.png',
  };
}

async function submit(client, storage, overrides = {}) {
  return createPaymentSubmission({
    client,
    storage,
    auth: {userId: PARENT_A},
    file: imageFile(overrides.contents ?? 'payment proof'),
    input: {
      studentId: STUDENT_A,
      academicYearId: AY_A,
      feeCategory: 'ACADEMIC',
      amountClaimed: 333,
      upiTransactionId: 'UTR-001',
      ...overrides,
    },
  });
}

test('pending payment submission never affects fee ledger balance', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();

  const result = await submit(client, storage);

  assert.equal(result.feePaymentSubmission.status, 'pending');
  assert.equal(client.ledgerEntries.length, 0);
  assert.equal(client.feePayments.length, 0);
  assert.equal(storage.puts.length, 1);
});

test('duplicate UTR is rejected before file write', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  await submit(client, storage);

  const secondStorage = new FakeStorage();
  await assert.rejects(
    () => submit(client, secondStorage, {contents: 'different proof'}),
    (error) => error instanceof ApiError && error.code === 'already-exists',
  );

  assert.equal(secondStorage.puts.length, 0);
});

test('duplicate screenshot hash is rejected before file write', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  await submit(client, storage);

  const secondStorage = new FakeStorage();
  await assert.rejects(
    () => submit(client, secondStorage, {upiTransactionId: 'UTR-002'}),
    (error) => error instanceof ApiError && error.code === 'already-exists',
  );

  assert.equal(secondStorage.puts.length, 0);
});

test('confirm creates one ledger entry and retry is idempotent', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  const created = await submit(client, storage);

  const first = await confirmPaymentSubmission({
    client,
    auth: {userId: ACCOUNTANT_A},
    submissionId: created.feePaymentSubmission.id,
  });
  const second = await confirmPaymentSubmission({
    client,
    auth: {userId: ACCOUNTANT_A},
    submissionId: created.feePaymentSubmission.id,
  });

  assert.equal(first.status, 'confirmed');
  assert.equal(second.status, 'already_confirmed');
  assert.equal(client.ledgerEntries.length, 1);
  assert.equal(client.ledgerEntries[0].params[4], 'PAYMENT');
  assert.equal(client.ledgerEntries[0].params[6], 'fee_payment_submissions');
  assert.equal(client.ledgerEntries[0].params[8], -333);
});

test('concurrent confirm attempts on one submission create one ledger entry', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  const created = await submit(client, storage);

  const results = await Promise.all([
    confirmPaymentSubmission({client, auth: {userId: ACCOUNTANT_A}, submissionId: created.feePaymentSubmission.id}),
    confirmPaymentSubmission({client, auth: {userId: ACCOUNTANT_A}, submissionId: created.feePaymentSubmission.id}),
  ]);

  assert.equal(results.filter((result) => result.status === 'confirmed').length, 1);
  assert.equal(results.filter((result) => result.status === 'already_confirmed').length, 1);
  assert.equal(client.ledgerEntries.length, 1);
});

test('reject requires a non-empty reason and leaves ledger untouched', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  const created = await submit(client, storage);

  await assert.rejects(
    () => rejectPaymentSubmission({
      client,
      auth: {userId: ACCOUNTANT_A},
      submissionId: created.feePaymentSubmission.id,
      rejectionReason: ' ',
    }),
    (error) => error instanceof ApiError && error.code === 'invalid-argument',
  );

  const rejected = await rejectPaymentSubmission({
    client,
    auth: {userId: ACCOUNTANT_A},
    submissionId: created.feePaymentSubmission.id,
    rejectionReason: 'Screenshot does not show the UTR.',
  });
  assert.equal(rejected.status, 'rejected');
  assert.equal(client.ledgerEntries.length, 0);
  assert.equal(client.notifications.length, 1);
});

test('non-branch staff is denied on confirm and reject', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  const created = await submit(client, storage);

  await assert.rejects(
    () => confirmPaymentSubmission({client, auth: {userId: ACCOUNTANT_B}, submissionId: created.feePaymentSubmission.id}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
  await assert.rejects(
    () => rejectPaymentSubmission({
      client,
      auth: {userId: ACCOUNTANT_B},
      submissionId: created.feePaymentSubmission.id,
      rejectionReason: 'Not visible.',
    }),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );
});

test('parent cannot read another parent payment submission', async () => {
  const client = new FakeClient();
  const storage = new FakeStorage();
  const created = await submit(client, storage);

  await assert.rejects(
    () => getPaymentSubmission({client, auth: {userId: PARENT_B}, submissionId: created.feePaymentSubmission.id}),
    (error) => error instanceof ApiError && error.code === 'permission-denied',
  );

  const parentList = await listPaymentSubmissions({client, auth: {userId: PARENT_A}});
  assert.equal(parentList.feePaymentSubmissions.length, 1);
  assert.equal(parentList.feePaymentSubmissions[0].screenshotSha256, sha256(Buffer.from('payment proof')));
});
