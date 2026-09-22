const {withClient}=require('./db');
const {randomUUID}=require('node:crypto');
let messaging;
function fcm(){
 if(!messaging){
  const {initializeApp,applicationDefault}=require('firebase-admin/app');
  const {getMessaging}=require('firebase-admin/messaging');
  const projectId=process.env.FCM_PROJECT_ID;if(!projectId)throw new Error('FCM_PROJECT_ID is required.');
  messaging=getMessaging(initializeApp({credential:applicationDefault(),projectId},'neon-push-'+randomUUID()));
 }
 return messaging;
}
async function sendPush(item){
 // Keep private message content out of lock-screen payloads and account-switch races.
 return fcm().send({token:item.token,notification:{title:'Vidya Nexus',body:'You have a new notification.'},data:{notificationId:item.notification_id},android:{collapseKey:item.notification_id},apns:{headers:{'apns-collapse-id':item.notification_id}}});
}
async function runPushBatch({withDb=withClient,send=sendPush}={}){
 let handled=0;
 for(let i=0;i<20;i++){
  const item=await withDb(async c=>{
   await c.query('begin');try{
    const r=(await c.query("select * from notification_push_deliveries where (status='pending' and next_attempt_at<=now()) or (status='sending' and lease_until<now()) order by next_attempt_at,id for update skip locked limit 1")).rows[0];
    if(!r){await c.query('commit');return null;}
    await c.query("update notification_push_deliveries set status='sending',attempts=attempts+1,lease_until=now()+interval '5 minutes' where id=$1",[r.id]);
    const device=(await c.query(`with recursive session_chain as (
      select s.* from auth_sessions s join push_devices p on p.session_id=s.id where p.id=$1
      union all select s.* from auth_sessions s join session_chain prior on s.id=prior.superseded_by
     ) select p.token,n.id as notification_id from push_devices p join notifications n on n.id=$2
       join users u on u.id=n.user_id join branches b on b.id=n.branch_id join organizations o on o.id=n.organization_id
     where p.id=$1 and p.user_id=n.user_id and p.is_active and u.is_active and b.is_active and o.is_active
       and ((u.branch_id=n.branch_id and u.organization_id=n.organization_id) or (u.role='parent' and exists(select 1 from students child where child.parent_id=u.id and child.branch_id=n.branch_id and child.organization_id=n.organization_id)))
       and exists(select 1 from session_chain where superseded_by is null and revoked_at is null and expires_at>now())
       and not exists(select 1 from session_chain where revoked_at is not null)`,[r.device_id,r.notification_id])).rows[0];
    if(!device){await c.query("update notification_push_deliveries set status='cancelled',lease_until=null,last_error='Device, session or membership is no longer active' where id=$1",[r.id]);await c.query('commit');return {cancelled:true};}
    await c.query('commit');return {...r,...device,attempts:r.attempts+1};
   }catch(e){await c.query('rollback');throw e;}
  });
  if(!item)break;handled++;if(item.cancelled)continue;
  try{
   const messageId=await send(item);
   await withDb(c=>c.query("update notification_push_deliveries set status='accepted',accepted_at=now(),provider_message_id=$2,last_error=null,lease_until=null where id=$1 and status='sending'",[item.id,messageId]));
  }catch(e){
   const code=String(e.code??'transport-error');
   const invalid=['messaging/registration-token-not-registered','messaging/invalid-registration-token'].includes(code);
   await withDb(async c=>{
    if(invalid)await c.query('update push_devices set is_active=false,updated_at=now() where id=$1',[item.device_id]);
    await c.query("update notification_push_deliveries set status=$2,last_error=$3,next_attempt_at=now()+($4*interval '1 second'),lease_until=null where id=$1 and status='sending'",[item.id,invalid||item.attempts>=10?'failed':'pending',code,Math.min(3600,30*2**Math.min(item.attempts,7))]);
   });
  }
 }
 return handled;
}
function startNotificationWorker(){
 if(process.env.FCM_ENABLED!=='true'){console.log('FCM push worker disabled; Neon inbox remains available.');return ()=>{};}
 let busy=false,stopped=false;
 const tick=async()=>{if(busy||stopped)return;busy=true;try{await runPushBatch();}catch(e){console.error('[notification-worker]',e.code??e.message);}finally{busy=false;}};
 const timer=setInterval(tick,5000);timer.unref();void tick();return ()=>{stopped=true;clearInterval(timer);};
}
module.exports={runPushBatch,startNotificationWorker};
