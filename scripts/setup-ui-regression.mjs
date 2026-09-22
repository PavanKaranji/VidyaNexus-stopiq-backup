import test from 'node:test';
import assert from 'node:assert/strict';
import {computeSetupProgress} from '../web/src/services/setupProgress.ts';
import {carryForwardTotal} from '../web/src/features/fees/carryForwardReport.ts';

test('principal can open every setup step before any prerequisites are completed', () => {
  const steps = computeSetupProgress(null, 'principal');
  assert.ok(steps.every(step => step.unlocked));
  for (const id of ['academic-year', 'attendance-config', 'working-calendar', 'classes', 'subjects', 'syllabus', 'fees', 'timetable', 'holidays', 'school-calendar']) {
    assert.ok(steps.some(step => step.id === id));
  }
});
test('working calendar is required for every active year without re-locking Principal navigation', () => {
  const data = {academicYears: [{id:'ay',isActive:true,attendanceMode:'per_day'}]};
  const step = computeSetupProgress(data,'principal').find(s=>s.id==='working-calendar');
  assert.equal(step.completed,false); assert.equal(step.unlocked,true);
  assert.equal(computeSetupProgress({...data,workingCalendars:[{academicYearId:'ay'}]},'principal').find(s=>s.id==='working-calendar').completed,true);
});
test('setup navigation change does not unlock other role workflows', () => {
  assert.ok(computeSetupProgress(null, 'accountant').some(step => !step.unlocked));
});
test('carry-forward sums money separately for processed debt and credit, excluding skipped entries', () => {
  const report = {processed_opening_balance: [{sourceBalance: 1200}, {sourceBalance: 0.1}, {sourceBalance: 0.2}], processed_prior_credit: [{sourceBalance: -300}, {sourceBalance: -50}], already_carried_forward: [{sourceBalance: 500}]};
  assert.equal(carryForwardTotal(report, 'processed_opening_balance'), 1200.3);
  assert.equal(carryForwardTotal(report, 'processed_prior_credit'), -350);
  assert.equal(carryForwardTotal(report, 'already_carried_forward'), null);
  assert.equal(carryForwardTotal(null, 'processed_opening_balance'), 0);
});
