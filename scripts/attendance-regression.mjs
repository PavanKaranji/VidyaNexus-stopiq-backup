import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {ApiError} = require('../server/neon-api/src/errors');
const {createAttendanceService} = require('../functions/attendance');
const service = createAttendanceService(ApiError);
const c = {id: 'class-a', organization_id: 'org-a', branch_id: 'branch-a', academic_year_id: 'ay-a', class_teacher_id: 'class-teacher'};
const ay = {id: 'ay-a', organization_id: 'org-a', branch_id: 'branch-a', starts: '2026-01-01', ends: '2026-12-31', attendance_mode: 'per_day'};
const caller = (role, id = 'class-teacher', branch = 'branch-a') => ({id, role, organization_id: 'org-a', branch_id: branch});
const denied = (p) => assert.rejects(p, (e) => e.code === 'permission-denied');
function client(overrides = {}) {
  return {async query(sql, params) {
    if (sql.includes('from classes')) return {rows: [c], rowCount: 1};
    if (sql.includes('from academic_years')) return {rows: [ay], rowCount: 1};
    if (sql.includes('from attendance where') || sql.includes('from period_attendance where')) return {rows: [{id: 'a', class_id: c.id, academic_year_id: ay.id, date: '2026-08-03', period_number: 1, status: 'absent', version: 1}], rowCount: 1};
    if (sql.includes('from timetable') || sql.includes('from attendance_actual_periods')) return {rows: [], rowCount: overrides.assigned ? 1 : 0};
    if (sql.includes('from working_calendars')) return {rows: [{working_weekdays: [1,2,3,4,5]}], rowCount: 1};
    if (sql.includes('from working_calendar_overrides')) return {rows: [], rowCount: 0};
    if (overrides.query) return overrides.query(sql, params);
    return {rows: [], rowCount: 0};
  }};
}
test('daily marking/correction denies subject-only teacher even when assigned to the class', async () => {
  await denied(service.assignment(client({assigned: true}), caller('teacher', 'subject-teacher'), c, '2026-08-03', null));
  await service.assignment(client(), caller('teacher'), c, '2026-08-03', null);
});
test('period marking/correction requires the exact period timetable assignment', async () => {
  await denied(service.assignment(client(), caller('teacher'), c, '2026-08-03', 2));
  await service.assignment(client({assigned: true}), caller('teacher'), c, '2026-08-03', 2);
});
test('Principal and Administrator retain same-branch daily and period management access', async () => {
  for (const role of ['principal','administrator']) for (const period of [null, 2]) {
    await service.assignment(client(), caller(role), c, '2026-08-03', period);
    await denied(service.assignment(client({assigned: true}), caller(role, 'manager', 'branch-b'), c, '2026-08-03', period));
  }
});
test('Accountant, parent and platform roles remain excluded from attendance writes', async () => {
  for (const role of ['accountant','parent','platform_admin','super_admin','admin']) for (const period of [null, 2]) {
    await denied(service.assignment(client({assigned: true}), caller(role), c, '2026-08-03', period));
  }
});
test('all marking and correction variants deny cross-branch callers', async () => {
  for (const period of [false, true]) for (const correction of [false, true]) {
    await denied(service.write(client(), caller('principal', 'p', 'branch-b'), {id:'a', classId:c.id, date:'2026-08-03', periodNumber:1, status:'present', reason:'Correction', expectedVersion:1}, period, correction));
  }
});
test('correction rejects missing/blank reason and stale version', async () => {
  for (const reason of [undefined, '', '   ']) await assert.rejects(service.write(client(), caller('principal'), {id:'a', status:'present', reason, expectedVersion:1}, false, true), /non-empty correction reason/);
  await assert.rejects(service.write(client(), caller('principal'), {id:'a', status:'present', reason:'Verified', expectedVersion:0}, false, true), /Reload/);
});
test('working calendar is Principal-only and cross-branch denied', async () => {
  for (const role of ['teacher','administrator','accountant','parent','platform_admin','super_admin']) await denied(service.saveCalendar(client(), caller(role), {academicYearId: ay.id}));
  await denied(service.saveCalendar(client(), caller('principal', 'p', 'branch-b'), {academicYearId: ay.id}));
});
test('calendar half-days weigh 0.5, explicit overrides win over weekdays', () => {
  const config = {workingWeekdays:[1,2,3,4,5], overrides:[{date:'2026-08-03',weight:0.5},{date:'2026-08-04',weight:0},{date:'2026-08-08',weight:1}]};
  assert.equal(service.weight(config,'2026-08-03'),0.5);
  assert.equal(service.weight(config,'2026-08-04'),0);
  assert.equal(service.weight(config,'2026-08-05'),1);
  assert.equal(service.weight(config,'2026-08-08'),1);
  assert.equal(service.weight(config,'2026-08-09'),0);
  assert.throws(()=>service.dateOnly('2026-02-30'), /valid/);
});
test('period marking fails closed without Principal confirmation, including half-days', async () => {
  const base = client({assigned:true});
  const db = {async query(sql, params) {
    if (sql.includes('from attendance_actual_periods')) return {rows:[],rowCount:0};
    if (sql.includes('from academic_years')) return {rows:[{...ay,attendance_mode:'per_period'}],rowCount:1};
    if (sql.includes('from working_calendar_overrides')) return {rows:[{date:'2026-08-03',weight:0.5,title:'Half-day'}],rowCount:1};
    return base.query(sql,params);
  }};
  await assert.rejects(service.write(db,caller('principal'),{classId:c.id,studentId:'student',date:'2026-08-03',periodNumber:1,status:'present'},true),/not been confirmed/);
});
test('period selection is Principal-only with cross-branch denial', async () => {
  for (const role of ['teacher','administrator','accountant','parent','platform_admin','super_admin']) await denied(service.savePeriods(client(),caller(role),{classId:c.id}));
  await denied(service.savePeriods(client(),caller('principal','p','branch-b'),{classId:c.id}));
});
test('period confirmation validates reason, distinct numbers and optimistic version', async () => {
  const base=client();
  const db={query:(sql,p)=>sql.includes('from academic_years')?{rows:[{...ay,attendance_mode:'per_period'}]}:base.query(sql,p)};
  const input={classId:c.id,date:'2026-08-03',periodNumbers:[],expectedVersion:0,reason:'Verified'};
  await assert.rejects(service.savePeriods(db,caller('principal'),{...input,reason:' '}),/reason/);
  await assert.rejects(service.savePeriods(db,caller('principal'),{...input,periodNumbers:[1,1]}),/distinct/);
  await assert.rejects(service.savePeriods(db,caller('principal'),{...input,expectedVersion:1}),/Reload/);
  await assert.rejects(service.savePeriods(db,caller('principal'),{...input,periodNumbers:[1]}),/no same-branch timetable/);
});
test('period percentages use only selected periods and weight half-days', async () => {
  const db = {async query(sql) {
    if (sql.includes('from students')) return {rows:[{id:'s',...c,class_id:c.id}]};
    if (sql.includes('from academic_years')) return {rows:[{...ay, starts:'2026-08-03',ends:'2026-08-05',attendance_mode:'per_period'}]};
    if (sql.includes('from classes')) return {rows:[c]};
    if (sql.includes('from working_calendars')) return {rows:[{working_weekdays:[1,2,3,4,5]}]};
    if (sql.includes('from working_calendar_overrides')) return {rows:[{date:'2026-08-04',weight:0.5}]};
    if (sql.includes('from attendance_period_days')) return {rows:[{date:'2026-08-03',periods:[1,3]},{date:'2026-08-04',periods:[2]},{date:'2026-08-05',periods:[]}]};
    if (sql.includes('from period_attendance')) return {rows:[{date:'2026-08-03',period_number:1,status:'present'},{date:'2026-08-03',period_number:3,status:'absent'},{date:'2026-08-04',period_number:2,status:'present'}]};
    return {rows:[]};
  }};
  const result = await service.studentReport(db,caller('principal'),'s',ay.id,'2026-08-05');
  assert.deepEqual(result.summary,{unavailable:null,workingDays:1.5,presentDays:1,unmarkedDays:0,percentage:66.67});
  const unconfigured = {query: (sql,p) => sql.includes('from attendance_period_days') ? {rows:[]} : db.query(sql,p)};
  const missing = await service.studentReport(unconfigured,caller('principal'),'s',ay.id,'2026-08-05');
  assert.match(missing.summary.unavailable,/not confirmed/); assert.equal(missing.summary.percentage,null);
});
test('student attendance report denies cross-branch and unrelated-parent reads', async () => {
  const db = {query: async()=>({rows:[{id:'student', ...c, parent_id:'parent-a'}]})};
  await denied(service.studentReport(db, caller('principal','p','branch-b'), 'student',ay.id));
  await denied(service.studentReport(db, caller('parent','parent-b'), 'student',ay.id));
});
