import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createTimetableService,effectiveVersion,slotsOn,conflict}=require('../functions/timetable');
class ErrorType extends Error {constructor(code,message){super(message);this.code=code;}}
const service=createTimetableService(ErrorType);
const caller=(role='principal',branch='a')=>({id:'user',role,branch_id:branch,organization_id:'org'});
const version=(id,from,revision,kind='weekly',status='published')=>({id,classId:'class',effectiveFrom:from,revision,kind,status,startDate:'2026-01-01',endDate:'2026-12-31'});
test('effective dating preserves older schedules and ignores drafts/future versions',()=>{
  const versions=[version('a','2026-01-01',1),version('b','2026-09-01',2),version('draft','2026-10-01',3,'weekly','draft')];
  assert.equal(effectiveVersion(versions,'class','2026-08-31').id,'a');
  assert.equal(effectiveVersion(versions,'class','2026-10-01').id,'b');
  assert.equal(effectiveVersion(versions,'class','2027-01-01'),undefined);
});
test('one-date substitution wins for only that date; latest same-date revision wins',()=>{
  const versions=[version('weekly','2026-01-01',1),version('override','2026-09-14',2,'date'),version('override2','2026-09-14',3,'date')];
  assert.equal(effectiveVersion(versions,'class','2026-09-14').id,'override2');
  assert.equal(effectiveVersion(versions,'class','2026-09-21').id,'weekly');
});
test('empty date override explicitly cancels the day without falling back to weekly',()=>{
  const versions=[version('weekly','2026-01-01',1),version('empty','2026-09-14',2,'date')];
  const slots=[{id:'slot',versionId:'weekly',dayOfWeek:1,periodNumber:1}];
  assert.deepEqual(slotsOn(versions,slots,'class','2026-09-14'),[]);
  assert.equal(slotsOn(versions,slots,'class','2026-09-21').length,1);
});
test('teacher and room overlaps use times even when period numbers differ',()=>{
  const a={classId:'a',teacherId:'t',roomId:'r',startTime:'09:00',endTime:'10:00'};
  assert.match(conflict(a,{...a,classId:'b',roomId:'other',startTime:'09:30',endTime:'10:30'}),/Teacher/);
  assert.match(conflict(a,{...a,classId:'b',teacherId:'other'}),/Room/);
  assert.match(conflict(a,{...a,teacherId:'other',roomId:'other'}),/Class/);
  assert.equal(conflict(a,{...a,classId:'b',startTime:'10:00',endTime:'11:00'}),null);
});
test('missing legacy times fail closed for a shared resource',()=>{
  assert.match(conflict({classId:'a',teacherId:'t',startTime:null},{classId:'b',teacherId:'t',startTime:'09:00',endTime:'10:00'}),/legacy/);
});
test('all timetable writes exclude teachers, parents and platform roles',async()=>{
  const db={query:()=>{throw Error('must deny before SQL');}};
  for(const role of ['teacher','parent','platform_admin','super_admin','admin']) {
    for(const action of [()=>service.createVersion(db,caller(role),{}),()=>service.createRoom(db,caller(role),{name:'R'}),()=>service.publish(db,caller(role),'id')])
      await assert.rejects(action,e=>e.code==='permission-denied');
  }
});
test('Principal Administrator Accountant keep same-branch timetable management',()=>{
  for(const role of ['principal','administrator','accountant'])service.scope(caller(role),caller(role));
});
test('version create and publish deny cross-branch parent entity; no writes',async()=>{
  const db={query:async()=>({rows:[{id:'v',class_id:'c',branch_id:'b',organization_id:'org'}]})};
  await assert.rejects(service.createVersion(db,caller(),{classId:'c'}),e=>e.code==='permission-denied');
  await assert.rejects(service.publish(db,caller(),'v'),e=>e.code==='permission-denied');
});
test('room creation derives branch and organization from caller, not input',async()=>{
  let inserted;
  const db={query:async(sql,p)=>{if(sql.startsWith('insert into timetable_rooms')){inserted=p;return {rows:[{id:'room',name:'R'}]};}return {rows:[]};}};
  await service.createRoom(db,caller(),{name:'R',branchId:'foreign',organizationId:'foreign'});
  assert.deepEqual(inserted,['a','org','R','user']);
});
test('workspace denies cross-branch AY and class access',async()=>{
  const db={query:async()=>({rows:[]})};
  await assert.rejects(service.workspace(db,caller(),{academicYearId:'foreign'}),e=>e.code==='permission-denied');
  await assert.rejects(service.workspace(db,caller(),{classId:'foreign'}),e=>e.code==='permission-denied');
});
test('duplicate slots and one-date weekday mismatch are rejected before transaction',async()=>{
  const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
  const day=new Date(date).getUTCDay()||7;
  const db={query:async(sql)=>{assert.ok(sql.startsWith('select c.*'));return {rows:[{id:'c',branch_id:'a',organization_id:'org',starts:date,ends:date}]};}};
  const s={dayOfWeek:day,periodNumber:1,startTime:'09:00',endTime:'10:00'};
  const input={classId:'c',kind:'date',effectiveFrom:date,reason:'test',slots:[s,s]};
  await assert.rejects(service.createVersion(db,caller(),input),/Duplicate slot/);
  await assert.rejects(service.createVersion(db,caller(),{...input,slots:[{...s,dayOfWeek:day===7?1:day+1}]}),/weekday/);
});
