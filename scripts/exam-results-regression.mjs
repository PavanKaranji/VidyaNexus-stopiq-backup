import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),service=require('../server/neon-api/src/exam_results');
const caller=(role='teacher',branch='b')=>({id:'u',role,branch_id:branch,organization_id:'o'});
const input=(version=0)=>({studentId:'student',score:12,expectedVersion:version,reason:'Marked'});
function db({maximum=20,assigned=true,status='scheduled',eligible=true}={}){
 let result;const writes=[];
 return {writes,query:async(sql,p=[])=>{
  if(sql.startsWith('select * from exam_schedules'))return {rows:[{id:'exam',class_id:'class',class_subject_id:'subject',organization_id:'o',branch_id:'b',academic_year_id:'ay',max_marks:maximum,status}]};
  if(sql.startsWith('select id from class_subjects'))return {rows:assigned?[{id:'subject'}]:[],rowCount:assigned?1:0};
  if(sql.startsWith('select s.id,s.name'))return {rows:eligible?[{id:'student',name:'Student'}]:[]};
  if(sql.startsWith('select * from exam_results'))return {rows:result?[structuredClone(result)]:[]};
  if(sql.startsWith('insert into exam_results')){writes.push({sql,p});result={id:'result',exam_id:p[3],student_id:p[4],score:p[5],maximum_marks:p[6],version:(result?.version??0)+1};return {rows:[structuredClone(result)]};}
  if(sql.startsWith('insert'))writes.push({sql,p});return {rows:[],rowCount:0};
 }};
}
test('exam-specific result uses configured maximum and audits every version',async()=>{const c=db();assert.equal((await service.save(c,caller(),'exam',input())).result.version,1);assert.equal((await service.save(c,caller(),'exam',input(1))).result.version,2);const h=c.writes.filter(w=>w.sql.includes('exam_result_audit'));assert.equal(h.length,2);assert.equal(h[1].p[3].version,1);assert.equal(h[1].p[4].version,2);assert.equal(h[1].p[4].maximum_marks,20);});
test('duplicate/stale submission cannot overwrite the result',async()=>{const c=db();await service.save(c,caller(),'exam',input());await assert.rejects(service.save(c,caller(),'exam',input()),e=>e.code==='already-exists');assert.equal(c.writes.filter(w=>w.sql.includes('insert into exam_results(')).length,1);});
test('cross-branch read and write denied',async()=>{for(const work of [c=>service.workspace(c,caller('principal','foreign'),'exam'),c=>service.save(c,caller('principal','foreign'),'exam',input())]){const c=db();await assert.rejects(work(c),e=>e.code==='permission-denied');assert.equal(c.writes.length,0);}});
test('teacher requires subject assignment and student must be eligible',async()=>{await assert.rejects(service.save(db({assigned:false}),caller(),'exam',input()),e=>e.code==='permission-denied');await assert.rejects(service.save(db({eligible:false}),caller(),'exam',input()),e=>e.code==='permission-denied');await service.save(db({assigned:false}),caller('principal'),'exam',input());});
test('unconfigured maximum, cancelled exam, invalid score and missing reason fail closed',async()=>{for(const options of [{maximum:null},{maximum:0},{status:'cancelled'}])await assert.rejects(service.save(db(options),caller(),'exam',input()),e=>e.code==='failed-precondition');for(const fields of [{score:21},{score:-1},{score:NaN},{reason:' '},{expectedVersion:-1}])await assert.rejects(service.save(db(),caller(),'exam',{...input(),...fields}),e=>e.code==='invalid-argument');});
test('parent, accountant, administrator and platform roles cannot grade',async()=>{for(const role of ['parent','accountant','administrator','platform_admin','super_admin'])await assert.rejects(service.save(db(),caller(role),'exam',input()),e=>e.code==='permission-denied');});
