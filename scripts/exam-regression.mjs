import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createExamService}=require('../functions/exams');
class E extends Error {constructor(code,message){super(message);this.code=code;}}
const service=createExamService(E);
const caller=(role='principal',branch='b')=>({id:'u',role,branch_id:branch,organization_id:'o'});
const input=()=>({classId:'c',classSubjectId:'s',type:'test',label:'Unit 1',date:'2026-09-14',startTime:'09:00',endTime:'10:00',maxMarks:20,syllabus:'Chapter 1',instructions:'',reason:'Scheduled',expectedVersion:1});
function db(options={}) {
 const writes=[];const exam={id:'e',class_id:'c',version:1,status:'scheduled',exam_date:'2026-09-14'};
 return {writes,exam,query:async(sql,p=[])=>{
  if(sql.includes('from classes'))return {rows:[{id:'c',branch_id:'b',organization_id:'o',academic_year_id:'ay',class_teacher_id:options.teacher??'u'}]};
  if(sql.includes('from academic_years'))return {rows:[{id:'ay',branch_id:'b',organization_id:'o',starts:'2026-01-01',ends:'2026-12-31'}]};
  if(sql.includes('from class_subjects'))return {rows:options.noSubject?[]:[{id:'s',subject_name:'Maths'}]};
  if(sql.startsWith('select id from exam_schedules'))return {rows:[],rowCount:options.overlap?1:0};
  if(sql.includes('from exam_schedules'))return {rows:[{...exam}]};
  if(/^(insert|update)/.test(sql))writes.push({sql,p});
  if(sql.startsWith('update exam_schedules')){exam.version++;if(sql.includes("status='cancelled'"))exam.status='cancelled';}
  return {rows:sql.startsWith('insert into exam_schedules')?[{id:'e'}]:[],rowCount:0};
 }};
}
test('create derives subject and tenant, and writes an audit record',async()=>{
 const c=db();await service.save(c,caller(),{...input(),organizationId:'foreign',branchId:'foreign',subject:'Spoof'});
 const insert=c.writes.find(w=>w.sql.startsWith('insert into exam_schedules'));assert.deepEqual(insert.p.slice(0,6),['o','b','ay','c','s','Maths']);assert.ok(c.writes.some(w=>w.sql.includes('exam_schedule_audit')));
});
test('update and cancellation record before/after version history',async()=>{
 const c=db();await service.save(c,caller(),input(),'e');await service.cancel(c,caller(),'e',{expectedVersion:2,reason:'Rescheduled'});
 const audit=c.writes.filter(w=>w.sql.includes('exam_schedule_audit'));assert.equal(audit.length,2);assert.equal(JSON.parse(audit[0].p[3]).version,1);assert.equal(JSON.parse(audit[0].p[4]).version,2);assert.equal(JSON.parse(audit[1].p[4]).status,'cancelled');
});
test('create update cancel all deny cross-branch access without writes',async()=>{
 for(const work of [(c)=>service.save(c,caller('principal','foreign'),input()),(c)=>service.save(c,caller('principal','foreign'),input(),'e'),(c)=>service.cancel(c,caller('principal','foreign'),'e',input())]){const c=db();await assert.rejects(work(c),e=>e.code==='permission-denied');assert.equal(c.writes.length,0);}
});
test('teacher must be class teacher, not merely subject teacher',async()=>{
 await assert.rejects(service.save(db({teacher:'other'}),caller('teacher'),input()),e=>e.code==='permission-denied');await service.save(db(),caller('teacher'),input());
});
test('Accountant can schedule but only Principal/Administrator may cancel',async()=>{
 await service.save(db(),caller('accountant'),input());for(const role of ['teacher','accountant'])await assert.rejects(service.cancel(db(),caller(role),'e',input()),e=>e.code==='permission-denied');for(const role of ['principal','administrator'])await service.cancel(db(),caller(role),'e',input());
});
test('parents and platform roles denied all writes',async()=>{
 for(const role of ['parent','platform_admin','super_admin','admin'])for(const work of [()=>service.save(db(),caller(role),input()),()=>service.save(db(),caller(role),input(),'e'),()=>service.cancel(db(),caller(role),'e',input())])await assert.rejects(work,e=>e.code==='permission-denied');
});
test('overlap, foreign subject, out-of-year date and missing reason rejected',async()=>{
 await assert.rejects(service.save(db({overlap:true}),caller(),input()),/overlapping/);await assert.rejects(service.save(db({noSubject:true}),caller(),input()),e=>e.code==='permission-denied');await assert.rejects(service.save(db(),caller(),{...input(),date:'2027-01-01'}),/academic year/);await assert.rejects(service.save(db(),caller(),{...input(),reason:' '}),/reason/);
});
test('stale updates and cancellation require reload; empty cancellation reason rejected',async()=>{
 await assert.rejects(service.save(db(),caller(),{...input(),expectedVersion:0},'e'),/Reload/);await assert.rejects(service.cancel(db(),caller(),'e',{...input(),expectedVersion:0}),/Reload/);await assert.rejects(service.cancel(db(),caller(),'e',{...input(),reason:''}),/reason/);
});
test('workspace rejects foreign academic year',async()=>{await assert.rejects(service.workspace({query:async()=>({rows:[]})},caller(),{academicYearId:'foreign'}),e=>e.code==='permission-denied');});
