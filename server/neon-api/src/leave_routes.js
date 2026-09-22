const {verifyAccessToken}=require('./auth');
const {loadCallerContext}=require('./caller_context');
const {withClient}=require('./db');
const {ApiError}=require('./errors');
const {createLeaveService}=require('../../../functions/leave');
const service=createLeaveService(ApiError);
function leaveRoutes(app) {
  const route=(method,path,action)=>app[method](path,verifyAccessToken,async(req,res,next)=>{
    try {res.json(await withClient(async(client)=>{
      const caller=await loadCallerContext(client,req.auth);
      if (!caller) throw new ApiError('permission-denied','Active school user required.');
      return action(client,caller,req);
    }));} catch(e) {next(e);}
  });
  route('get','/api/leave/workspace',(c,u)=>service.workspace(c,u));
  route('post','/api/leave/requests',(c,u,r)=>service.create(c,u,r.body));
  route('post','/api/leave/requests/:id/decision',(c,u,r)=>service.decide(c,u,r.params.id,r.body));
  route('post','/api/leave/requests/:id/finalize-attendance',(c,u,r)=>service.decide(c,u,r.params.id,r.body,true));
}
module.exports={leaveRoutes};
