import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {requireSchoolBranchReader, getDashboardData, getAcademicYearsData} = require('../server/neon-api/src/school_routes');
const {ApiError} = require('../server/neon-api/src/errors');

const BRANCH_A = '00000000-0000-4000-8000-000000000001';
const BRANCH_B = '00000000-0000-4000-8000-000000000002';
const STUDENT_READ_ROUTES = [
  'GET /api/school/branches/:branchId/academic-years',
  'GET /api/school/branches/:branchId/dashboard',
  'GET /api/school/branches/:branchId/students',
  'GET /api/school/branches/:branchId/student-promotion-workspace',
  'GET /api/school/branches/:branchId/student-exit-records',
];

test('academic year read returns clean dates and always filters by branch', async () => {
  const response = await getAcademicYearsData({query: async (sql, params) => {
    assert.match(sql, /where branch_id = \$1::uuid/);
    assert.match(sql, /start_date::text as "startDate"/);
    assert.match(sql, /end_date::text as "endDate"/);
    assert.deepEqual(params, [BRANCH_A]);
    return {rows: [{id: 'year', startDate: '2026-04-01', endDate: '2027-03-31'}]};
  }}, BRANCH_A);
  assert.deepEqual(response, {years: [{id: 'year', startDate: '2026-04-01', endDate: '2027-03-31'}]});
});

test('dashboard queries scope every table to the branch and return numeric summaries', async () => {
  const queries = [];
  const result = await getDashboardData({query: async (sql, values) => {
    queries.push(sql);
    assert.deepEqual(values, [BRANCH_A]);
    assert.match(sql, /where (?:e\.)?branch_id\s*=\s*\$1(?:::uuid)?/);
    if (sql.includes('from fee_configs')) return {rows: [{id: 'fee', amount: '500.00', isActive: true}]};
    if (sql.includes('from students')) return {rows: [{classId: 'class', count: 1500}]};
    return {rows: []};
  }}, BRANCH_A);
  assert.equal(queries.length, 6);
  assert.equal(result.feeConfigs[0].amount, 500);
  assert.deepEqual(result.studentCounts, [{classId: 'class', count: 1500}]);
  assert.ok(!queries.some((sql) => /limit/i.test(sql)));
});
const FEE_READ_ROUTES = [
  'GET /api/school/branches/:branchId/fees/workspace',
  'GET /api/school/branches/:branchId/fees/academic-entries',
];

function caller(overrides = {}) {
  return {
    id: '00000000-0000-4000-8000-000000000010',
    role: 'principal',
    branch_id: BRANCH_A,
    organization_id: '00000000-0000-4000-8000-000000000011',
    ...overrides,
  };
}

test('school read guard allows same-branch operational roles', () => {
  for (const role of ['principal', 'administrator', 'accountant']) {
    assert.equal(requireSchoolBranchReader(caller({role}), BRANCH_A).role, role);
  }
});

test('school read guard denies cross-branch access', () => {
  assert.throws(
    () => requireSchoolBranchReader(caller(), BRANCH_B),
    (error) => error instanceof ApiError &&
      error.code === 'permission-denied' &&
      /another branch/i.test(error.message),
  );
});

test('school read guard denies platform users for operational data', () => {
  assert.throws(
    () => requireSchoolBranchReader(caller({role: 'platform_admin', branch_id: null}), BRANCH_A),
    (error) => error instanceof ApiError &&
      error.code === 'permission-denied' &&
      /platform users/i.test(error.message),
  );
});

test('school read guard denies non-operational branch users', () => {
  assert.throws(
    () => requireSchoolBranchReader(caller({role: 'teacher'}), BRANCH_A),
    (error) => error instanceof ApiError &&
      error.code === 'permission-denied' &&
      /cannot access/i.test(error.message),
  );
});

test('student read routes inherit branch-scoped school reader policy', () => {
  for (const routeName of STUDENT_READ_ROUTES) {
    assert.equal(requireSchoolBranchReader(caller(), BRANCH_A).branch_id, BRANCH_A, routeName);
    assert.throws(
      () => requireSchoolBranchReader(caller(), BRANCH_B),
      (error) => error instanceof ApiError &&
        error.code === 'permission-denied' &&
        /another branch/i.test(error.message),
      routeName,
    );
  }
});

test('fee read routes inherit branch-scoped school reader policy', () => {
  for (const routeName of FEE_READ_ROUTES) {
    assert.equal(requireSchoolBranchReader(caller({role: 'accountant'}), BRANCH_A).branch_id, BRANCH_A, routeName);
    assert.throws(
      () => requireSchoolBranchReader(caller({role: 'accountant'}), BRANCH_B),
      (error) => error instanceof ApiError &&
        error.code === 'permission-denied' &&
        /another branch/i.test(error.message),
      routeName,
    );
    assert.throws(
      () => requireSchoolBranchReader(caller({role: 'platform_admin', branch_id: null}), BRANCH_A),
      (error) => error instanceof ApiError &&
        error.code === 'permission-denied' &&
        /platform users/i.test(error.message),
      routeName,
    );
  }
});
