import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {createGuardedSetupMutationHandler} = require('../functions/guarded_setup');
const {getAcademicSetupData} = require('../server/neon-api/src/school_routes');
const {isPlatformRole, normalizeRole} = require('../server/neon-api/src/caller_context');
class ApiError extends Error { constructor(code, message) { super(message); this.code = code; } }

function harness({role = 'principal', branch = 'a', count = 0, mode = 'per_day', subjects = [], failInsert = false} = {}) {
  const queries = [];
  const client = {async query(sql, values = []) {
    queries.push({sql, values});
    if (sql.includes('from academic_years ay')) return {rows: [{academicYearId: 'year', branchId: 'a', attendanceMode: mode, dailyAttendanceCount: count, periodAttendanceCount: 0}]};
    if (sql.includes('from academic_years')) return {rows: [{id: 'year', branch_id: 'a', organization_id: 'org'}]};
    if (sql.includes('from syllabus_boards')) return {rows: [{id: 'board'}]};
    if (sql.includes('from classes')) return {rows: [{id: 'class'}]};
    if (sql.includes('from class_subjects')) return {rows: subjects};
    if (sql.includes('insert into class_subjects') && failInsert) throw Error('Simulated insert failure');
    return {rows: []};
  }};
  const caller = {id: 'caller', role, branch_id: branch, organization_id: 'org'};
  const handler = createGuardedSetupMutationHandler({HttpsError: ApiError, withClient: fn => fn(client), loadCallerContext: async () => caller, isPlatformRole, normalizeRole});
  return {queries, call: (operation, input) => handler({auth: {uid: 'caller', userId: 'caller'}, data: {operation, input}})};
}
const input = {academicYearId: 'year', syllabusId: 'board', classSubjectsByClass: {class: ['Math', 'English']}};

test('syllabus saves as one transaction with server-derived tenancy', async () => {
  const h = harness();
  const result = await h.call('SaveSubjectConfiguration', {...input, branchId: 'injected'});
  assert.equal(result.savedClassCount, 1); assert.equal(result.insertedSubjectCount, 2);
  assert.equal(h.queries.at(-1).sql, 'commit');
  assert.ok(h.queries.filter(q => q.sql.includes('insert into')).every(q => q.values[0] === 'org' && q.values[1] === 'a'));
});
test('syllabus rejects foreign classes and missing class lists without writes', async () => {
  for (const lists of [{foreign: ['Math']}, {}]) {
    const h = harness();
    await assert.rejects(h.call('SaveSubjectConfiguration', {...input, classSubjectsByClass: lists}), {code: 'invalid-argument'});
    assert.equal(h.queries.at(-1).sql, 'rollback');
    assert.ok(!h.queries.some(q => q.sql.includes('insert into')));
  }
});
test('only same-branch principal can save syllabus', async () => {
  for (const opts of [{branch: 'b'}, ...['administrator','accountant','teacher','parent','platform_admin','super_admin'].map(role => ({role}))]) {
    await assert.rejects(harness(opts).call('SaveSubjectConfiguration', input), {code: 'permission-denied'});
  }
});
test('subject updates reactivate without overwriting teacher assignments and soft-remove old names', async () => {
  const h = harness({subjects: [{id: 'm', subject_name: 'Math', is_active: false}, {id: 'e', subject_name: 'English', is_active: true}, {id: 'o', subject_name: 'Old', is_active: true}]});
  const result = await h.call('SaveSubjectConfiguration', input);
  assert.equal(result.reactivatedSubjectCount, 1); assert.equal(result.removedSubjectCount, 1);
  assert.ok(!h.queries.some(q => q.sql.includes('teacher_id')));
});
test('syllabus failure rolls back instead of reporting partial success', async () => {
  const h = harness({failInsert: true});
  await assert.rejects(h.call('SaveSubjectConfiguration', input), /Simulated insert failure/);
  assert.equal(h.queries.at(-1).sql, 'rollback');
});
test('attendance configuration validates mode and locks changes after recorded attendance', async () => {
  await assert.rejects(harness().call('SetAttendanceMode', {academicYearId: 'year', attendanceMode: 'bad'}), {code: 'invalid-argument'});
  await assert.rejects(harness({count: 1}).call('SetAttendanceMode', {academicYearId: 'year', attendanceMode: 'per_period'}), {code: 'failed-precondition'});
  const result = await harness({count: 1}).call('SetAttendanceMode', {academicYearId: 'year', attendanceMode: 'per_day'});
  assert.equal(result.canChange, false);
});
test('attendance configuration preserves principal/administrator scope and rejects other branches and roles', async () => {
  for (const role of ['principal', 'administrator']) {
    const result = await harness({role}).call('SetAttendanceMode', {academicYearId: 'year', attendanceMode: 'per_period'});
    assert.equal(result.attendanceMode, 'per_period');
  }
  for (const opts of [{branch: 'b'}, ...['accountant','teacher','parent','platform_admin','super_admin'].map(role => ({role}))]) {
    await assert.rejects(harness(opts).call('SetAttendanceMode', {academicYearId: 'year', attendanceMode: 'per_day'}), {code: 'permission-denied'});
  }
});
test('academic setup reads are branch-scoped and are not silently truncated', async () => {
  let queries = 0;
  const result = await getAcademicSetupData({query: async (sql, values) => {
    queries++; assert.deepEqual(values, ['a']); assert.match(sql, /branch_id = \$1::uuid/); assert.doesNotMatch(sql, /\blimit\b/i); return {rows: []};
  }}, 'a');
  assert.equal(queries, 7); assert.deepEqual(result.years, []); assert.deepEqual(result.syllabusConfigurations, []);
});
