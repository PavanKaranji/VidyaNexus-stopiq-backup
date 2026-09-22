const {verifyAccessToken}=require('./auth');
const {loadCallerContext}=require('./caller_context');
const {withClient}=require('./db');
const {ApiError}=require('./errors');
const {createExamService}=require('../../../functions/exams');
const service=createExamService(ApiError);
function examRoutes(app){const route=(method,path,action)=>app[method](path,verifyAccessToken,async(req,res,next)=>{try{res.json(await withClient(async(client)=>{const caller=await loadCallerContext(client,req.auth);if(!caller)throw new ApiError('permission-denied','Active school user required.');return action(client,caller,req);}));}catch(e){next(e);}});
 route('get','/api/exams/workspace',(c,u,r)=>service.workspace(c,u,r.query));
 route('post','/api/exams',(c,u,r)=>service.save(c,u,r.body));
 route('post','/api/exams/:id',(c,u,r)=>service.save(c,u,r.body,r.params.id));
 route('post','/api/exams/:id/cancel',(c,u,r)=>service.cancel(c,u,r.params.id,r.body));
}
module.exports={examRoutes};
