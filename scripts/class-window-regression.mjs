import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const service=require('../server/neon-api/src/class_window');
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
const schoolClass={id:'class',branch_id:'branch',organization_id:'org',academic_year_id:'year',class_teacher_id:'class-teacher'};
const caller=(role='teacher',id='class-teacher',branch='branch')=>({id,role,branch_id:branch,organization_id:'org'});
function database(){
 let row;const writes=[];
 return {writes,get row(){return row;},query:async(sql,p=[])=>{
  if(sql.startsWith('select * from classes'))return {rows:[schoolClass]};
  if(sql.includes('from academic_years'))return {rows:[{id:'year',name:'Year',starts:'2026-01-01',ends:'2099-12-31'}]};
  if(sql.startsWith('select id,grade'))return {rows:[{id:'class',classTeacherId:'class-teacher'}]};
  if(sql.includes('select class_id from students'))return {rows:[{class_id:'class'}]};
  if(sql.includes('from attendance_period_days'))return {rows:[{}],rowCount:1};
  if(sql.includes('from attendance_actual_periods'))return {rows:[{id:'slot',periodNumber:1,teacherId:'subject-teacher',subject:'Math'}]};
  if(sql.includes('from school_class_windows'))return {rows:row?[structuredClone(row)]:[]};
  if(sql.startsWith('insert into school_class_windows')){
   writes.push(sql);row={...row,id:'entry',organization_id:p[0],branch_id:p[1],academic_year_id:p[2],class_id:p[3],timetable_id:p[4],date:p[5],period_number:p[6],subject:p[7],topic:p[8],homework:p[9],syllabus_reference:p[10],version:(row?.version??0)+1};return {rows:[{id:'entry'}]};
  }
  if(sql.startsWith('update school_class_windows')){writes.push(sql);row.published_snapshot=p[1];row.published_version=row.version;}
  if(sql.startsWith('select s.id,s.parent_id'))return {rows:[{id:'child',parent_id:'parent'}]};
  if(sql.startsWith('insert'))writes.push(sql);
  return {rows:[{id:'notification'}],rowCount:1};
 }};
}
const input=(expectedVersion=0,topic='Private lesson')=>({classId:'class',date,periodNumber:1,topic,homework:'Practice',syllabusReference:'Unit 1',reason:'Lesson recorded',expectedVersion});
test('draft is private and creates no notification; assigned subject teacher cannot publish',async()=>{
 const c=database();await service.save(c,caller('teacher','subject-teacher'),input());
 assert.equal((await service.workspace(c,caller('parent','parent'),{classId:'class',date})).entries.length,0);
 assert.equal(c.writes.filter(s=>s.startsWith('insert into notifications')).length,0);
 await assert.rejects(service.publish(c,caller('teacher','subject-teacher'),'entry',{expectedVersion:1,reason:'Publish'}),e=>e.code==='permission-denied');
});
test('publication notifies once; later draft preserves parent-visible published snapshot',async()=>{
 const c=database();await service.save(c,caller(),input());
 assert.equal((await service.publish(c,caller(),'entry',{expectedVersion:1,reason:'Reviewed'})).notifications,1);
 assert.equal((await service.publish(c,caller(),'entry',{expectedVersion:1,reason:'Retry'})).replayed,true);
 await service.save(c,caller(),input(1,'Unpublished revision'));
 const visible=await service.workspace(c,caller('parent','parent'),{classId:'class',date});
 assert.equal(visible.entries[0].topic,'Private lesson');
 assert.equal(c.writes.filter(s=>s.startsWith('insert into notifications')).length,1);
});
test('cross-branch save and publication are denied before writes',async()=>{
 const c=database();await service.save(c,caller(),input());const count=c.writes.length;
 await assert.rejects(service.save(c,caller('principal','foreign','other'),input(1)),e=>e.code==='permission-denied');
 await assert.rejects(service.publish(c,caller('principal','foreign','other'),'entry',{expectedVersion:1,reason:'Publish'}),e=>e.code==='permission-denied');
 assert.equal(c.writes.length,count);
});
test('reason, assignment and optimistic version checks are enforced',async()=>{
 const c=database();await assert.rejects(service.save(c,caller(),{...input(),reason:' '}),e=>e.code==='invalid-argument');
 await assert.rejects(service.save(c,caller('teacher','unassigned'),input()),e=>e.code==='permission-denied');
 await service.save(c,caller('principal','principal'),input());
 await assert.rejects(service.save(c,caller(),input()),e=>e.code==='already-exists');
 await assert.rejects(service.publish(c,caller(),'entry',{expectedVersion:1,reason:' '}),e=>e.code==='invalid-argument');
});
