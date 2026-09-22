import crypto from 'node:crypto';
import fs from 'node:fs';
import pg from 'pg';
import {verifiedDatabaseConfig} from '../server/neon-api/src/database_config.js';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {hashPassword} = require('../server/neon-api/src/passwords');

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const env = {};
  for (const raw of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

async function apiPost(path, body, token) {
  const response = await fetch(`${process.env.API_BASE_URL ?? 'http://127.0.0.1:4000'}${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-vidya-client': 'web',
      ...(token ? {authorization: `Bearer ${token}`} : {}),
    },
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => null);
  return {status: response.status, payload};
}

async function login(email, password) {
  const result = await apiPost('/auth/login', {email, password});
  if (result.status !== 200 || !result.payload?.accessToken || !result.payload?.refreshToken) {
    throw new Error(`Login failed for ${email}: ${result.status} ${JSON.stringify(result.payload)}`);
  }
  return result.payload;
}

const env = {...readEnvFile('.env.local'), ...process.env};
const databaseUrl = env.DATABASE_URL_DIRECT ?? env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL_DIRECT or DATABASE_URL is required.');
process.env.JWT_ACCESS_SECRET = env.JWT_ACCESS_SECRET;
process.env.REFRESH_TOKEN_PEPPER = env.REFRESH_TOKEN_PEPPER;
process.env.PASSWORD_RESET_TOKEN_PEPPER = env.PASSWORD_RESET_TOKEN_PEPPER;

const pool = new pg.Pool({
  ...verifiedDatabaseConfig(databaseUrl),
  max: 1,
});

const runId = crypto.randomUUID().slice(0, 8);
const password = `PassC-${runId}-Smoke!42`;
const passwordHash = await hashPassword(password);
const ids = {
  organizationId: crypto.randomUUID(),
  branchId: crypto.randomUUID(),
  sourceAcademicYearId: crypto.randomUUID(),
  targetAcademicYearId: crypto.randomUUID(),
  sourceClassId: crypto.randomUUID(),
  targetClassId: crypto.randomUUID(),
  principalId: crypto.randomUUID(),
  accountantId: crypto.randomUUID(),
  debtStudentId: crypto.randomUUID(),
  creditStudentId: crypto.randomUUID(),
  zeroStudentId: crypto.randomUUID(),
  transferredStudentId: crypto.randomUUID(),
  disputedStudentId: crypto.randomUUID(),
};
const principalEmail = `passc-principal-${runId}@example.test`;
const accountantEmail = `passc-accountant-${runId}@example.test`;

const client = await pool.connect();
try {
  await client.query('begin');
  await client.query('insert into organizations (id, name, is_active) values ($1::uuid, $2, true)', [ids.organizationId, `Pass C Smoke Org ${runId}`]);
  await client.query('insert into branches (id, organization_id, name, address, is_active) values ($1::uuid, $2::uuid, $3, $4, true)', [
    ids.branchId,
    ids.organizationId,
    `Pass C Smoke Branch ${runId}`,
    'Smoke test branch',
  ]);
  await client.query(
    `insert into academic_years (id, organization_id, branch_id, name, start_date, end_date, is_active)
     values
       ($1::uuid, $3::uuid, $4::uuid, $5, '2025-04-01', '2026-03-31', false),
       ($2::uuid, $3::uuid, $4::uuid, $6, '2026-04-01', '2027-03-31', true)`,
    [ids.sourceAcademicYearId, ids.targetAcademicYearId, ids.organizationId, ids.branchId, `Pass C Source ${runId}`, `Pass C Target ${runId}`],
  );
  await client.query(
    `insert into classes (id, organization_id, branch_id, academic_year_id, grade, section)
     values
       ($1::uuid, $3::uuid, $4::uuid, $5::uuid, 5, 'A'),
       ($2::uuid, $3::uuid, $4::uuid, $6::uuid, 6, 'A')`,
    [ids.sourceClassId, ids.targetClassId, ids.organizationId, ids.branchId, ids.sourceAcademicYearId, ids.targetAcademicYearId],
  );
  await client.query(
    `insert into users (
       id, firebase_uid, organization_id, branch_id, name, email, phone, role,
       password_hash, password_hash_algorithm, password_set_at,
       requires_password_setup, password_reset_required, is_active, created_at, updated_at
     ) values
       ($1::uuid, $2, $3::uuid, $4::uuid, 'Pass C Principal', $5, null, 'principal', $6, 'argon2id', now(), false, false, true, now(), now()),
       ($7::uuid, $8, $3::uuid, $4::uuid, 'Pass C Accountant', $9, null, 'accountant', $6, 'argon2id', now(), false, false, true, now(), now())`,
    [
      ids.principalId,
      `passc-principal-${runId}`,
      ids.organizationId,
      ids.branchId,
      principalEmail,
      passwordHash,
      ids.accountantId,
      `passc-accountant-${runId}`,
      accountantEmail,
    ],
  );
  await client.query(
    `insert into students (id, organization_id, branch_id, class_id, name, admission_number, status)
     values
       ($1::uuid, $6::uuid, $7::uuid, $8::uuid, 'Debt Student', $9, 'active'),
       ($2::uuid, $6::uuid, $7::uuid, $8::uuid, 'Credit Student', $10, 'active'),
       ($3::uuid, $6::uuid, $7::uuid, $8::uuid, 'Zero Student', $11, 'active'),
       ($4::uuid, $6::uuid, $7::uuid, $8::uuid, 'Transferred Student', $12, 'transferred'),
       ($5::uuid, $6::uuid, $7::uuid, $8::uuid, 'Disputed Student', $13, 'active')`,
    [
      ids.debtStudentId,
      ids.creditStudentId,
      ids.zeroStudentId,
      ids.transferredStudentId,
      ids.disputedStudentId,
      ids.organizationId,
      ids.branchId,
      ids.sourceClassId,
      `P-C-DEBT-${runId}`,
      `P-C-CREDIT-${runId}`,
      `P-C-ZERO-${runId}`,
      `P-C-TRANSFER-${runId}`,
      `P-C-DISPUTE-${runId}`,
    ],
  );
  await client.query(
    `insert into fee_ledger_entries (
       organization_id, branch_id, academic_year_id, student_id, entry_type,
       fee_category, source_table, source_id, amount_delta, occurred_at, memo, metadata, created_by
     ) values
       ($1::uuid, $2::uuid, $3::uuid, $4::uuid, 'CHARGE', 'ACADEMIC', 'smoke', null, 1200, now(), 'Smoke debt balance', '{}', $8::uuid),
       ($1::uuid, $2::uuid, $3::uuid, $5::uuid, 'PAYMENT', 'ACADEMIC', 'smoke', null, -300, now(), 'Smoke prior credit', '{}', $8::uuid),
       ($1::uuid, $2::uuid, $3::uuid, $6::uuid, 'CHARGE', 'ACADEMIC', 'smoke', null, 450, now(), 'Smoke transferred debt', '{}', $8::uuid),
       ($1::uuid, $2::uuid, $3::uuid, $7::uuid, 'CHARGE', 'ACADEMIC', 'smoke', null, 500, now(), 'Smoke disputed debt', '{}', $8::uuid)`,
    [
      ids.organizationId,
      ids.branchId,
      ids.sourceAcademicYearId,
      ids.debtStudentId,
      ids.creditStudentId,
      ids.transferredStudentId,
      ids.disputedStudentId,
      ids.principalId,
    ],
  );
  await client.query(
    `insert into fee_disputes (organization_id, branch_id, student_id, academic_year_id, fee_category, status, reason, opened_by)
     values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, 'ACADEMIC', 'open', 'Smoke unresolved dispute', $5::uuid)`,
    [ids.organizationId, ids.branchId, ids.disputedStudentId, ids.sourceAcademicYearId, ids.principalId],
  );
  await client.query('commit');
} catch (error) {
  await client.query('rollback');
  throw error;
} finally {
  client.release();
}

const principalSession = await login(principalEmail, password);
const accountantSession = await login(accountantEmail, password);
const denied = await apiPost('/api/guarded-mutation', {
  operation: 'GenerateFeeOpeningBalances',
  input: {
    sourceAcademicYearId: ids.sourceAcademicYearId,
    targetAcademicYearId: ids.targetAcademicYearId,
    mode: 'student',
    studentId: ids.debtStudentId,
  },
}, accountantSession.accessToken);

const smokeState = {
  runId,
  ids,
  principalEmail,
  accountantEmail,
  password,
  principalAccessToken: principalSession.accessToken,
  accountantAccessToken: accountantSession.accessToken,
  principalRefreshToken: principalSession.refreshToken,
  accountantRefreshToken: accountantSession.refreshToken,
};
fs.writeFileSync('/tmp/vidya-carry-forward-smoke.json', JSON.stringify(smokeState, null, 2));

const seededCount = await pool.query(
  'select count(*)::int as count from students where branch_id = $1::uuid',
  [ids.branchId],
);

console.log(`smoke_run_id=${runId}`);
console.log(`seeded_branch_id=${ids.branchId}`);
console.log(`seeded_students_in_branch=${seededCount.rows[0].count}`);
console.log(`principal_login_status=200 email=${principalEmail}`);
console.log(`accountant_login_status=200 email=${accountantEmail}`);
console.log(`non_principal_direct_generate_status=${denied.status}`);
console.log(`non_principal_direct_generate_error=${denied.payload?.error?.message ?? denied.payload?.message ?? 'none'}`);
console.log('browser_state_file=/tmp/vidya-carry-forward-smoke.json');

if (process.argv.includes('--exercise')) {
  const studentRun = await apiPost('/api/guarded-mutation', {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      sourceAcademicYearId: ids.sourceAcademicYearId,
      targetAcademicYearId: ids.targetAcademicYearId,
      mode: 'student',
      studentId: ids.debtStudentId,
    },
  }, principalSession.accessToken);
  console.log(`student_mode_status=${studentRun.status}`);
  console.log(`student_mode_report_counts=${JSON.stringify(Object.fromEntries(Object.entries(studentRun.payload?.data?.report ?? {}).map(([key, value]) => [key, Array.isArray(value) ? value.length : 0])))}`);

  const studentLedger = await pool.query(
    `
      select entry_type, amount_delta, fee_category
      from fee_ledger_entries
      where academic_year_id = $1::uuid
        and student_id = $2::uuid
        and entry_type = 'OPENING_BALANCE'
      order by created_at desc
      limit 1
    `,
    [ids.targetAcademicYearId, ids.debtStudentId],
  );
  console.log(`student_mode_opening_balance_readback=${JSON.stringify(studentLedger.rows)}`);

  const bulkRun = await apiPost('/api/guarded-mutation', {
    operation: 'GenerateFeeOpeningBalances',
    input: {
      sourceAcademicYearId: ids.sourceAcademicYearId,
      targetAcademicYearId: ids.targetAcademicYearId,
      mode: 'bulk_branch',
    },
  }, principalSession.accessToken);
  console.log(`bulk_mode_status=${bulkRun.status}`);
  console.log(`bulk_mode_report_counts=${JSON.stringify(Object.fromEntries(Object.entries(bulkRun.payload?.data?.report ?? {}).map(([key, value]) => [key, Array.isArray(value) ? value.length : 0])))}`);

  const targetLedger = await pool.query(
    `
      select entry_type, count(*)::int as count, sum(amount_delta)::float as amount_sum
      from fee_ledger_entries
      where academic_year_id = $1::uuid
        and branch_id = $2::uuid
        and entry_type in ('OPENING_BALANCE', 'PRIOR_CREDIT')
      group by entry_type
      order by entry_type
    `,
    [ids.targetAcademicYearId, ids.branchId],
  );
  console.log(`target_ledger_summary=${JSON.stringify(targetLedger.rows)}`);
}

await pool.end();
