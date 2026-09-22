const {verifyAccessToken}=require('./auth');
const {loadCallerContext}=require('./caller_context');
const {withClient}=require('./db');
const {ApiError}=require('./errors');
const service=require('./notifications');
function notificationRoutes(app){
 const route=(method,path,action)=>app[method](path,verifyAccessToken,async(req,res,next)=>{try{res.json(await withClient(async client=>{
  const caller=await loadCallerContext(client,req.auth);if(!caller)throw new ApiError('permission-denied','Active school user required.');return action(client,caller,req);
 }));}catch(e){next(e);}});
 route('post','/api/notices',(c,u,r)=>service.dispatch(c,u,r.body));
 route('get','/api/notices',(c,u)=>service.history(c,u));
 route('get','/api/notices/audience',(c,u)=>service.audience(c,u));
 route('get','/api/notifications',(c,u,r)=>service.inbox(c,u,r.query));
 route('post','/api/notifications/:id/read',(c,u,r)=>service.acknowledge(c,u,r.params.id,true));
 route('post','/api/notifications/:id/received',(c,u,r)=>service.acknowledge(c,u,r.params.id,false));
 route('post','/api/notification-devices',(c,u,r)=>service.registerDevice(c,u,r.auth,r.body));
 route('post','/api/notification-devices/unregister',(c,u,r)=>service.unregisterDevice(c,u,r.auth,r.body));
}
module.exports={notificationRoutes};
