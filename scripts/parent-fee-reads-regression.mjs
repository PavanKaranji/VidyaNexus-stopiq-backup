import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {getParentNonAcademicDues}=createRequire(import.meta.url)('../server/neon-api/src/fee_routes');
test('non-academic parent dues scope linked child and derive AY and balance from ledger, including confirmed proofs',async()=>{
 const dues=[{id:'assignment',studentId:'child',academicYearId:'source-year',ledgerBalance:125.25}];
 const result=await getParentNonAcademicDues({query:async(sql,params)=>{
  assert.deepEqual(params,['parent']);assert.match(sql,/s.parent_id=\$1/);assert.match(sql,/l.academic_year_id as "academicYearId"/);
  assert.match(sql,/sum\(l.amount_delta\)/);assert.match(sql,/p.non_academic_fee_assignment_id/);assert.match(sql,/b.is_active/);assert.match(sql,/o.is_active/);
  assert.doesNotMatch(sql,/join classes|a.status\s*=/);return {rows:dues};
 }},'parent');assert.deepEqual(result,dues);
});
