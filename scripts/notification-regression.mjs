import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const service=require('../server/neon-api/src/notifications');
const {runPushBatch}=require('../server/neon-api/src/notification_worker');
const id='10000000-0000-4000-8000-000000000001',key='10000000-0000-4000-8000-000000000002';
const caller=(role='principal',branch='b')=>({id:'u',role,branch_id:branch,organization_id:'o'});
const input=()=>({title:'Notice',message:'Hello',type:'memo',classIds:[id],requestKey:key});
function db({foreign=false,own=true,session=true,classTeacher='u'}={}){
 let dispatch;const writes=[];
 return {writes,query:async(sql,p=[])=>{
  if(sql.includes('from classes'))return {rows:foreign?[]:[{id,class_teacher_id:classTeacher}]};
  if(sql.includes('from notice_dispatches where actor'))return {rows:dispatch?[dispatch]:[]};
  if(sql.includes('select distinct u.id'))return {rows:[{id:'parent'}]};
  if(sql.startsWith('insert into notice_dispatches'))dispatch={id,payload:p[4],recipient_count:p[5]};
  if(sql.startsWith('select id from auth_sessions'))return {rows:session?[{id}]:[]};
  if(sql.startsWith('select id,title'))return {rows:[]};
  if(/^(insert|update)/.test(sql))writes.push({sql,p});
  return {rows:[{id}],rowCount:own?1:0};
 }};
}
test('notice retry creates one inbox record and one outbox insertion',async()=>{
 const c=db();assert.equal((await service.dispatch(c,caller(),input())).inboxCount,1);assert.equal((await service.dispatch(c,caller(),input())).replayed,true);
 assert.equal(c.writes.filter(w=>w.sql.startsWith('insert into notifications(')).length,1);assert.equal(c.writes.filter(w=>w.sql.startsWith('insert into notification_push_deliveries')).length,1);
 await assert.rejects(service.dispatch(c,caller(),{...input(),message:'Changed'}),e=>e.code==='already-exists');
});
test('notice audience must be in caller branch, and client supplied recipients are ignored',async()=>{
 const c=db({foreign:true});await assert.rejects(service.dispatch(c,caller(),input()),e=>e.code==='permission-denied');assert.equal(c.writes.length,0);
 const own=db();await service.dispatch(own,caller(),{...input(),userIds:['foreign']});assert.equal(own.writes.find(w=>w.sql.startsWith('insert into notifications(')).p[2],'parent');
});
test('Accountant, parent and platform roles remain denied notice composition and history',async()=>{
 for(const role of ['parent','accountant','platform_admin','super_admin'])for(const work of [()=>service.dispatch(db(),caller(role),input()),()=>service.history(db(),caller(role)),()=>service.audience(db(),caller(role))])await assert.rejects(work,e=>e.code==='permission-denied');
});
test('assigned class teacher can compose only for their own class; managers retain branch-wide access',async()=>{
 await service.dispatch(db(),caller('teacher'),input());
 for(const options of [{classTeacher:'other'},{foreign:true}]){const c=db(options);await assert.rejects(service.dispatch(c,caller('teacher'),input()),e=>e.code==='permission-denied');assert.equal(c.writes.length,0);}
 for(const role of ['principal','administrator'])await service.dispatch(db({classTeacher:'other'}),caller(role),input());
});
test('teacher audience and history enforce assignment and actor filters',async()=>{
 const queries=[];const c={query:async(sql,p)=>{queries.push({sql,p});return {rows:[]};}};
 await service.audience(c,caller('teacher'));await service.history(c,caller('teacher'));
 assert.match(queries[0].sql,/class_teacher_id=\$4/);assert.match(queries[1].sql,/actor_id=\$4/);assert.deepEqual(queries[0].p,['b','o','teacher','u']);
});
test('read and delivery acknowledgement cannot target another inbox',async()=>{
 for(const read of [true,false])await assert.rejects(service.acknowledge(db({own:false}),caller('parent'),id,read),e=>e.code==='permission-denied');
 const c=db();await service.acknowledge(c,caller('parent'),id,true);assert.deepEqual(c.writes[0].p,[id,'u','b','o',true,'parent']);
});
test('device owner/session derive from JWT, no arbitrary user ID registration',async()=>{
 const c=db();await service.registerDevice(c,caller('parent'),{sessionId:'session'},{token:'t'.repeat(30),platform:'android',userId:'foreign'});assert.deepEqual(c.writes[0].p.slice(0,2),['u','session']);
 await assert.rejects(service.registerDevice(db({session:false}),caller('parent'),{sessionId:'expired'},{token:'t'.repeat(30),platform:'android'}),e=>e.code==='unauthenticated');
});
test('inbox always scopes recipient; parent cross-branch access requires their own linked child',async()=>{
 for(const role of ['parent','teacher','principal']){
 let params;await service.inbox({query:async(sql,p)=>{assert.match(sql,/user_id=\$1 and \(\(branch_id=\$2 and organization_id=\$3\)/);assert.match(sql,/\$6='parent' and exists/);assert.match(sql,/s.parent_id=\$1/);params=p;return {rows:[]};}},caller(role));assert.deepEqual(params.slice(0,3),['u','b','o']);assert.equal(params[5],role);
 }
});
function workerDb(valid=true){let claimed=false;const writes=[];return {writes,withDb:async fn=>fn({query:async(sql,p=[])=>{
 if(sql.startsWith('select * from notification_push_deliveries')){if(claimed)return {rows:[]};claimed=true;return {rows:[{id:'job',notification_id:id,device_id:'device',attempts:0}]};}
 if(sql.startsWith('with recursive'))return {rows:valid?[{token:'token',notification_id:id}]:[]};
 if(sql.startsWith('update'))writes.push({sql,p});return {rows:[]};
 }})};}
test('FCM acceptance is not device delivery or inbox-read confirmation',async()=>{
 const c=workerDb();await runPushBatch({...c,send:async()=> 'provider-id'});assert.ok(c.writes.some(w=>w.sql.includes("status='accepted'")));assert.ok(!c.writes.some(w=>w.sql.includes('update notifications')));
});
test('transport failure retries durably without changing inbox existence',async()=>{
 const c=workerDb();await runPushBatch({...c,send:async()=>{throw new Error('offline');}});assert.equal(c.writes.at(-1).p[1],'pending');assert.ok(!c.writes.some(w=>w.sql.includes('update notifications')));
});
test('revoked session, disabled device or account change cancels queued push',async()=>{
 const c=workerDb(false);let sent=false;await runPushBatch({...c,send:async()=>{sent=true;}});assert.equal(sent,false);assert.ok(c.writes.some(w=>w.sql.includes("status='cancelled'")));
});
