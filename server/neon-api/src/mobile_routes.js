const {verifyAccessToken}=require('./auth');
const {loadCallerContext}=require('./caller_context');
const {withClient}=require('./db');
const {ApiError}=require('./errors');
const {createAttendanceService}=require('../../../functions/attendance');
const {createSchoolCalendarService}=require('../../../functions/school_calendar');
const {createTimetableService}=require('../../../functions/timetable');
const {createExamService}=require('../../../functions/exams');
const windows=require('./class_window');
const results=require('./exam_results');
const resources=require('./learning_resources');
async function childContext(client,caller,id){
 if(caller.role!=='parent')throw new ApiError('permission-denied','Parent access required.');
 const child=(await client.query(`select s.*,c.academic_year_id,c.grade,c.section from students s join classes c on c.id=s.class_id
 join branches b on b.id=s.branch_id join organizations o on o.id=s.organization_id where s.id=$1 and s.parent_id=$2 and b.is_active and o.is_active`,[id,caller.id])).rows[0];
 if(!child)throw new ApiError('permission-denied','This child is not linked to your account in an active school.');
 return {child,caller:{...caller,branch_id:child.branch_id,organization_id:child.organization_id}};
}
async function mobileWorkspace(client,caller){
 if(!['principal','teacher','parent'].includes(caller.role))throw new ApiError('permission-denied','Mobile school role required.');
 const user=(await client.query('select id,name,email,phone,role from users where id=$1',[caller.id])).rows[0];
 if(caller.role==='parent')return {user,children:(await client.query(`select s.id,s.name,s.status,s.admission_number as "admissionNumber",s.class_id as "classId",s.branch_id as "branchId",b.name as "branchName",c.grade,c.section,c.academic_year_id as "academicYearId" from students s join classes c on c.id=s.class_id join branches b on b.id=s.branch_id join organizations o on o.id=s.organization_id where s.parent_id=$1 and b.is_active and o.is_active order by s.name,s.id`,[caller.id])).rows,classes:[]};
 return {user,children:[],classes:(await client.query(`select c.id,c.grade,c.section,c.academic_year_id as "academicYearId",c.class_teacher_id as "classTeacherId" from classes c where c.branch_id=$1 and c.organization_id=$2 and ($3='principal' or c.class_teacher_id=$4 or exists(select 1 from class_subjects s where s.class_id=c.id and s.teacher_id=$4 and s.is_active) or exists(select 1 from timetable t where t.class_id=c.id and t.teacher_id=$4)) order by c.grade,c.section`,[caller.branch_id,caller.organization_id,caller.role,caller.id])).rows};
}
function mobileRoutes(app){
 const route=(method,path,action)=>app[method](path,verifyAccessToken,async(req,res,next)=>{try{res.json(await withClient(async c=>{const u=await loadCallerContext(c,req.auth);if(!u)throw new ApiError('permission-denied','Active user required.');return action(c,u,req);}));}catch(e){next(e);}});
 route('get','/api/mobile/workspace',(c,u)=>mobileWorkspace(c,u));
 route('get','/api/learning-resources',(c,u,r)=>resources.list(c,u,r.query.classId));
 route('post','/api/learning-resources',(c,u,r)=>resources.save(c,u,r.body));
 app.get('/api/learning-resources/:id/file',verifyAccessToken,async(req,res,next)=>{try{const file=await withClient(async c=>{const u=await loadCallerContext(c,req.auth);if(!u)throw new ApiError('permission-denied','Active user required.');return resources.download(c,u,req.params.id);});res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Content-Type-Options','nosniff');res.attachment(file.filename);res.type(file.type).send(file.bytes);}catch(e){next(e);}});
 route('get','/api/exams/:id/results',(c,u,r)=>results.workspace(c,u,r.params.id));
 route('post','/api/exams/:id/results',(c,u,r)=>results.save(c,u,r.params.id,r.body));
 route('get','/api/class-window/workspace',(c,u,r)=>windows.workspace(c,u,r.query));
 route('post','/api/class-window/drafts',(c,u,r)=>windows.save(c,u,r.body));
 route('post','/api/class-window/:id/publish',(c,u,r)=>windows.publish(c,u,r.params.id,r.body));
 route('get','/api/mobile/students/:id/:view',async(c,u,r)=>{
  const context=await childContext(c,u,r.params.id),child=context.child,caller=context.caller;
  const input={...r.query,classId:child.class_id,academicYearId:r.query.academicYearId||child.academic_year_id};
  if(r.params.view==='attendance')return createAttendanceService(ApiError).studentReport(c,caller,child.id,input.academicYearId);
  if(r.params.view==='calendar')return createSchoolCalendarService(ApiError).workspace(c,caller,input);
  if(r.params.view==='timetable')return createTimetableService(ApiError).workspace(c,caller,input);
  if(r.params.view==='exams')return createExamService(ApiError).workspace(c,caller,input);
  if(r.params.view==='class-window')return windows.workspace(c,caller,input);
  if(r.params.view==='resources')return resources.list(c,caller,child.class_id);
  if(r.params.view==='profile')return {student:{id:child.id,name:child.name,status:child.status,admissionNumber:child.admission_number,grade:child.grade,section:child.section},results:await results.forStudent(c,child.id)};
  throw new ApiError('not-found','Unknown student view.');
 });
}
module.exports={mobileRoutes,mobileWorkspace,childContext};
