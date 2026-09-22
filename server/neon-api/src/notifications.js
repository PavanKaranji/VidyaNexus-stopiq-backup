const {ApiError}=require('./errors');
const roles=['principal','administrator','accountant','teacher','parent'];
const managers=['principal','administrator'];
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function requireSchool(caller,allowed=roles){if(!caller||!allowed.includes(caller.role)||!caller.branch_id||!caller.organization_id)throw new ApiError('permission-denied','School notification access denied.');}
function requireText(value,label,max){if(typeof value!=='string'||!value.trim()||value.length>max)throw new ApiError('invalid-argument',`${label} is required (maximum ${max} characters).`);return value.trim();}
async function transaction(client,work){await client.query('begin');try{const result=await work();await client.query('commit');return result;}catch(e){await client.query('rollback');throw e;}}
async function dispatch(client,caller,input){
 requireSchool(caller,[...managers,'teacher']);
 if(!input||typeof input!=='object')throw new ApiError('invalid-argument','Notice content is required.');
 const title=requireText(input.title,'Title',160),message=requireText(input.message,'Message',5000);
 if(!uuid.test(input.requestKey)||!Array.isArray(input.classIds)||!input.classIds.length||input.classIds.length>500||input.classIds.some(id=>!uuid.test(id)))throw new ApiError('invalid-argument','Request key and selected classes are required.');
 if(!['memo','activity','school_feed'].includes(input.type))throw new ApiError('invalid-argument','Invalid notice type.');
 let socialUrl='';if(input.type==='school_feed'){try{const u=new URL(input.socialUrl);if(u.protocol!=='https:')throw new Error();socialUrl=u.href;}catch{throw new ApiError('invalid-argument','School feed requires a valid HTTPS URL.');}}
 const classIds=[...new Set(input.classIds)].sort(),payload={title,message,type:input.type,socialUrl,classIds};
 return transaction(client,async()=>{
  const classes=await client.query('select id,class_teacher_id from classes where id=any($1::uuid[]) and branch_id=$2 and organization_id=$3 for share',[classIds,caller.branch_id,caller.organization_id]);
  if(classes.rows.length!==classIds.length)throw new ApiError('permission-denied','A selected class is outside your branch.');
  if(caller.role==='teacher'&&classes.rows.some(c=>c.class_teacher_id!==caller.id))throw new ApiError('permission-denied','Notice composition requires class-teacher assignment for every selected class.');
  await client.query('select pg_advisory_xact_lock(hashtextextended($1,0))',[caller.id+':notice:'+input.requestKey]);
  const existing=(await client.query('select id,payload,recipient_count from notice_dispatches where actor_id=$1 and request_key=$2',[caller.id,input.requestKey])).rows[0];
  if(existing){if(JSON.stringify(existing.payload)!==JSON.stringify(JSON.parse(JSON.stringify(payload)))){
   // jsonb key order is not significant.
   for(const k of Object.keys(payload))if(JSON.stringify(existing.payload[k])!==JSON.stringify(payload[k]))throw new ApiError('already-exists','Request key already used for a different notice.');
  }return {dispatchId:existing.id,inboxCount:existing.recipient_count,replayed:true};}
  const parents=(await client.query("select distinct u.id from students s join users u on u.id=s.parent_id where s.class_id=any($1::uuid[]) and s.branch_id=$2 and s.organization_id=$3 and lower(s.status)='active' and u.role='parent' and u.is_active=true",[classIds,caller.branch_id,caller.organization_id])).rows;
  if(!parents.length)throw new ApiError('failed-precondition','No active linked parents in the selected classes. Nothing sent.');
  const d=(await client.query('insert into notice_dispatches(organization_id,branch_id,actor_id,request_key,payload,recipient_count) values($1,$2,$3,$4,$5,$6) returning id',[caller.organization_id,caller.branch_id,caller.id,input.requestKey,payload,parents.length])).rows[0];
  for(const parent of parents){
   const n=(await client.query("insert into notifications(organization_id,branch_id,user_id,title,message,type,metadata,created_by,dispatch_id) values($1,$2,$3,$4,$5,$6,$7,$8,$9) returning id",[caller.organization_id,caller.branch_id,parent.id,title,message,input.type,JSON.stringify({socialUrl}),caller.id,d.id])).rows[0];
   await client.query("insert into notification_push_deliveries(notification_id,device_id) select $1,p.id from push_devices p join auth_sessions s on s.id=p.session_id where p.user_id=$2 and p.is_active=true and s.revoked_at is null and s.expires_at>now() on conflict do nothing",[n.id,parent.id]);
  }
  return {dispatchId:d.id,inboxCount:parents.length,replayed:false};
 });
}
async function inbox(client,caller,input={}){
 requireSchool(caller);const limit=Math.min(100,Math.max(1,Number(input.limit)||50));
 const offset=Math.max(0,Number(input.offset)||0);if(!Number.isInteger(offset)||!Number.isInteger(limit))throw new ApiError('invalid-argument','Invalid pagination.');
 const {rows}=await client.query(`select id,title,message,type,metadata,is_read as "isRead",created_at as "createdAt",read_at as "readAt",delivered_at as "deliveredAt" from notifications where user_id=$1 and ((branch_id=$2 and organization_id=$3) or ($6='parent' and exists(select 1 from students s join branches b on b.id=s.branch_id join organizations o on o.id=s.organization_id where s.parent_id=$1 and s.branch_id=notifications.branch_id and s.organization_id=notifications.organization_id and b.is_active and o.is_active))) order by created_at desc,id desc limit $4 offset $5`,[caller.id,caller.branch_id,caller.organization_id,limit,offset,caller.role]);
 return {notifications:rows,nextOffset:rows.length===limit?offset+limit:null};
}
async function acknowledge(client,caller,id,read){
 requireSchool(caller);if(!uuid.test(id))throw new ApiError('invalid-argument','Invalid notification.');
 const result=await client.query(`update notifications set delivered_at=coalesce(delivered_at,now()),is_read=case when $5 then true else is_read end,read_at=case when $5 then coalesce(read_at,now()) else read_at end,updated_at=now() where id=$1 and user_id=$2 and ((branch_id=$3 and organization_id=$4) or ($6='parent' and exists(select 1 from students s join branches b on b.id=s.branch_id join organizations o on o.id=s.organization_id where s.parent_id=$2 and s.branch_id=notifications.branch_id and s.organization_id=notifications.organization_id and b.is_active and o.is_active))) returning id`,[id,caller.id,caller.branch_id,caller.organization_id,read,caller.role]);
 if(!result.rowCount)throw new ApiError('permission-denied','Notification is not in your inbox.');return {id,acknowledged:true};
}
async function registerDevice(client,caller,auth,input){
 requireSchool(caller);const token=requireText(input.token,'Device token',4096);
 if(token.length<20||!['android','ios','web'].includes(input.platform))throw new ApiError('invalid-argument','Invalid device registration.');
 const active=(await client.query('select id from auth_sessions where id=$1 and user_id=$2 and revoked_at is null and expires_at>now()',[auth.sessionId,caller.id])).rows[0];
 if(!active)throw new ApiError('unauthenticated','Active session required for push registration.');
 return transaction(client,async()=>{
  const r=await client.query('insert into push_devices(user_id,session_id,token,platform) values($1,$2,$3,$4) on conflict(token) do update set user_id=excluded.user_id,session_id=excluded.session_id,platform=excluded.platform,is_active=true,updated_at=now() returning id',[caller.id,auth.sessionId,token,input.platform]);
  // Cancel a queued message if this device changed accounts before delivery.
  await client.query("update notification_push_deliveries d set status='cancelled' from notifications n where d.device_id=$1 and d.notification_id=n.id and n.user_id<>$2 and d.status in ('pending','sending')",[r.rows[0].id,caller.id]);
  return {deviceId:r.rows[0].id};
 });
}
async function unregisterDevice(client,caller,auth,input){requireSchool(caller);await client.query('update push_devices set is_active=false,updated_at=now() where user_id=$1 and session_id=$2 and token=$3',[caller.id,auth.sessionId,input.token]);return {unregistered:true};}
async function audience(client,caller){requireSchool(caller,[...managers,'teacher']);return {classes:(await client.query('select id,grade,section from classes where branch_id=$1 and organization_id=$2 and ($3<>\'teacher\' or class_teacher_id=$4) order by grade,section,id',[caller.branch_id,caller.organization_id,caller.role,caller.id])).rows};}
async function history(client,caller){requireSchool(caller,[...managers,'teacher']);return {dispatches:(await client.query(`select d.id,d.payload,d.recipient_count as "inboxCount",d.created_at as "createdAt",
 (select count(*)::int from notifications n where n.dispatch_id=d.id and n.is_read) as "readCount",
 (select count(*)::int from notification_push_deliveries p join notifications n on n.id=p.notification_id where n.dispatch_id=d.id and p.status='accepted') as "pushAcceptedCount",
 (select count(*)::int from notification_push_deliveries p join notifications n on n.id=p.notification_id where n.dispatch_id=d.id and p.status='pending') as "pushPendingCount"
 from notice_dispatches d where branch_id=$1 and organization_id=$2 and ($3<>'teacher' or actor_id=$4) order by created_at desc limit 100`,[caller.branch_id,caller.organization_id,caller.role,caller.id])).rows};}
module.exports={dispatch,inbox,acknowledge,registerDevice,unregisterDevice,history,audience,requireSchool};
