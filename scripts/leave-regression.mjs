import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createLeaveService}=require('../functions/leave');
const {ApiError}=require('../server/neon-api/src/errors');
const service=createLeaveService(ApiError);
const teacher={id:'teacher-a',role:'teacher',organization_id:'org',branch_id:'a'};
const c={id:'class',class_teacher_id:teacher.id,academic_year_id:'year',organization_id:'org',branch_id:'a'};
const ay={id:'year',organization_id:'org',branch_id:'a',starts:'2026-01-01',ends:'2026-12-31',attendance_mode:'per_period'};
const leave={id:'leave',organization_id:'org',branch_id:'a',academic_year_id:'year',class_id:'class',student_id:'student',from_date:'2026-08-03',to_date:'2026-08-03',leave_type:'student',reason:'Medical appointment',status:'approved',version:2};
const denied=p=>assert.rejects(p,e=>e.code==='permission-denied');
function db(){
  const records=[],sqls=[],effects=new Map();
  return {records,sqls,async query(sql,p=[]){
    sqls.push(sql);
    if(sql.includes('select details from leave_attendance_effects'))return {rows:effects.has(p[1])?[{details:effects.get(p[1])}]:[]};
    if(sql.startsWith('insert into leave_attendance_effects')){effects.set(p[1],JSON.parse(p[3]));return {rows:[]};}
    if(sql.includes('from working_calendars'))return {rows:[{working_weekdays:[1,2,3,4,5]}]};
    if(sql.includes('from working_calendar_overrides'))return {rows:[]};
    if(sql.includes('from attendance_period_days'))return {rows:[{version:1}]};
    if(sql.includes('from attendance_actual_periods'))return sql.startsWith('select 1')?{rows:[],rowCount:p.length===3||(p[2]===1&&p[3]===teacher.id)?1:0}:{rows:[{periodNumber:1,teacherId:teacher.id,subject:'Math'},{periodNumber:2,teacherId:'other',subject:'English'}]};
    if(sql.includes('from classes'))return {rows:[c]};
    if(sql.includes('from academic_years'))return {rows:[ay]};
    if(sql.includes('from students'))return {rows:[{...teacher,id:'student',class_id:c.id,status:'active'}]};
    if(sql.includes('from leave_requests'))return {rows:[leave]};
    if(sql.includes('from period_attendance'))return {rows:records.filter(r=>p.length===1?r.id===p[0]:r.period_number===p[3])};
    if(sql.startsWith('insert into period_attendance')){
      const r={id:`record-${p[8]}`,organization_id:p[0],branch_id:p[1],academic_year_id:p[2],student_id:p[3],class_id:p[4],date:p[5],status:p[6],version:1,period_number:p[8]};records.push(r);return {rows:[r]};
    }
    return {rows:[],rowCount:0};
  }};
}
test('class teacher approves own class but not another class or branch',()=>{
  service.canDecide(teacher,leave,c);
  assert.throws(()=>service.canDecide(teacher,leave,{...c,class_teacher_id:'other'}),/class-teacher/);
  assert.throws(()=>service.canDecide({...teacher,branch_id:'b'},leave,c),/denied/);
});
test('own periods apply directly; other teacher periods remain pending management',async()=>{
  const client=db();const result=await service.applyEffects(client,teacher,leave,ay,c);
  assert.equal(client.records.length,1);assert.equal(client.records[0].period_number,1);assert.equal(client.records[0].status,'leave');
  assert.equal(result[0].state,'pending_manager');assert.deepEqual(result[0].details.map(d=>d.state),['applied','pending_manager']);
  assert.ok(!client.sqls.includes('commit'),'nested attendance must not commit approval transaction');
});
test('Principal and Administrator finalize other teachers periods with idempotent retries',async()=>{
  for(const role of ['principal','administrator']){
    const client=db();await service.applyEffects(client,teacher,leave,ay,c);
    const result=await service.applyEffects(client,{...teacher,role,id:'manager'},leave,ay,c);
    assert.equal(result[0].state,'applied');assert.equal(client.records.length,2);
    await service.applyEffects(client,{...teacher,role,id:'manager'},leave,ay,c);assert.equal(client.records.length,2);
  }
});
test('teacher cannot use manager-finalization route',async()=>{
  await denied(service.decide(db(),teacher,leave.id,{expectedVersion:2},true));
});
test('finalizing outstanding periods never overwrites later corrections to applied periods',async()=>{
  const client=db();await service.applyEffects(client,teacher,leave,ay,c);
  client.records[0].status='present';
  await service.applyEffects(client,{...teacher,id:'manager',role:'principal'},leave,ay,c);
  assert.equal(client.records[0].status,'present');assert.equal(client.records[1].status,'leave');
});
test('all leave write operations reject foreign branches and excluded roles',async()=>{
  const foreign={...teacher,role:'principal',branch_id:'b'};
  for(const finalize of [false,true])await denied(service.decide(db(),foreign,leave.id,{status:'approved',expectedVersion:2},finalize));
  await denied(service.create(db(),foreign,{studentId:'student',fromDate:leave.from_date,toDate:leave.to_date,reason:'Leave'}));
  for(const role of ['accountant','platform_admin','super_admin','admin','parent']){
    await denied(service.decide(db(),{...teacher,role},leave.id,{status:'approved'},false));
  }
});
test('parent ownership and requester identity are verified, never supplied by client',async()=>{
  await denied(service.create(db(),{...teacher,role:'parent'},{studentId:'student',fromDate:leave.from_date,toDate:leave.to_date,reason:'Leave'}));
  await denied(service.create(db(),teacher,{requesterId:'victim'}));
});
test('rejection requires a reason and invalid decisions roll back',async()=>{
  for(const input of [{status:'rejected',comment:' '},{status:'cancelled',comment:'Invalid'}]){
    const client=db(),original=client.query;
    client.query=(sql,p)=>sql.startsWith('select *,from_date')?{rows:[{...leave,status:'pending',version:1}]}:original(sql,p);
    await assert.rejects(service.decide(client,teacher,leave.id,{...input,expectedVersion:1}),e=>e.code==='invalid-argument');
    assert.ok(client.sqls.includes('rollback'));assert.ok(!client.sqls.includes('commit'));
  }
});
test('unconfirmed periods and future dates remain explicit pending effects without attendance writes',async()=>{
  const client=db(),original=client.query;
  client.query=(sql,p)=>sql.includes('from attendance_period_days')?{rows:[]}:original(sql,p);
  const result=await service.applyEffects(client,teacher,leave,ay,c);assert.equal(result[0].state,'waiting_periods');assert.equal(client.records.length,0);
  const future=await service.applyEffects(client,teacher,{...leave,from_date:'2099-08-03',to_date:'2099-08-03'},ay,c);
  assert.equal(future[0].state,'deferred_date');assert.equal(client.records.length,0);
});
