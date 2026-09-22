import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';

const require = createRequire(import.meta.url);
require('../server/neon-api/src/env').loadLocalEnv();
const {Pool} = require('pg');
const {verifiedDatabaseConfig} = require('../server/neon-api/src/database_config');
const {hashPassword} = require('../server/neon-api/src/passwords');

const pool = new Pool({
  ...verifiedDatabaseConfig(process.env.DATABASE_URL),
});

const password = process.env.PAYMENT_PROOF_SMOKE_PASSWORD || 'SmokeProofPass123';
const run = Date.now();

try {
  const branchRows = await pool.query(`
    select distinct o.id org_id, b.id branch_id, b.name branch
    from students s
    join branches b on b.id = s.branch_id
    join organizations o on o.id = s.organization_id
    order by b.name
  `);
  const branchA = branchRows.rows.find((row) => row.branch.includes('Branch A')) ?? branchRows.rows[0];
  const branchB = branchRows.rows.find((row) => row.branch.includes('Branch B')) ?? branchRows.rows[1] ?? branchRows.rows[0];
  if (!branchA || !branchB) throw new Error('Need at least one seeded branch for payment-proof smoke.');

  const studentRows = await pool.query(
    `
      select s.id
      from students s
      where s.branch_id = $1::uuid
        and exists (
          select 1
          from academic_fee_entries afe
          where afe.student_id = s.id
        )
      order by s.name
      limit 1
    `,
    [branchA.branch_id],
  );
  const student = studentRows.rows[0];
  if (!student) throw new Error('Need a branch-A student with an academic fee entry for payment-proof smoke.');

  const parentEmail = `codex-parent-${run}@example.test`;
  const staffAEmail = `codex-accountant-a-${run}@example.test`;
  const staffBEmail = `codex-accountant-b-${run}@example.test`;
  const parentId = randomUUID();
  const staffAId = randomUUID();
  const staffBId = randomUUID();
  const passwordHash = await hashPassword(password);

  await pool.query('begin');
  await pool.query(
    `
      insert into users (
        id, organization_id, branch_id, email, name, role, is_active, password_hash,
        requires_password_setup, password_reset_required, created_at, updated_at
      ) values
        ($1::uuid, $2::uuid, $3::uuid, $4, 'Codex Proof Parent', 'parent', true, $5, false, false, now(), now()),
        ($6::uuid, $2::uuid, $3::uuid, $7, 'Codex Proof Accountant A', 'accountant', true, $5, false, false, now(), now()),
        ($8::uuid, $9::uuid, $10::uuid, $11, 'Codex Proof Accountant B', 'accountant', true, $5, false, false, now(), now())
    `,
    [
      parentId,
      branchA.org_id,
      branchA.branch_id,
      parentEmail,
      passwordHash,
      staffAId,
      staffAEmail,
      staffBId,
      branchB.org_id,
      branchB.branch_id,
      staffBEmail,
    ],
  );
  await pool.query('update students set parent_id = $1::uuid where id = $2::uuid', [parentId, student.id]);
  await pool.query('commit');

  console.log(JSON.stringify({
    password,
    parentEmail,
    staffAEmail,
    staffBEmail,
    branchA: branchA.branch_id,
    branchB: branchB.branch_id,
    studentId: student.id,
  }, null, 2));
} catch (error) {
  try {
    await pool.query('rollback');
  } catch {
    // ignore rollback cleanup failures in smoke seeding
  }
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
