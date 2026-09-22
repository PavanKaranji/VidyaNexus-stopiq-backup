const {ApiError}=require('./errors');
const {createAttendanceService}=require('../../../functions/attendance');
const a=createAttendanceService(ApiError);
const fail=(code,message)=>{throw new ApiError(code,message);};
async function exam(client,caller,id,lock=false){
 const e=(await client.query(`select * from exam_schedules where id=$1::uuid${lock?' for update':''}`,[id])).rows[0];
 if(!e)fail('not-found','Exam not found.');
 a.scope(caller,e,['principal','teacher']);
 if(caller.role==='teacher'){
  const assigned=await client.query(`select id from class_subjects where id=$1 and class_id=$2 and is_active and
   (teacher_id=$3 or exists(select 1 from teacher_subjects ts where ts.class_subject_id=class_subjects.id and ts.class_id=$2 and ts.teacher_id=$3))`,[e.class_subject_id,e.class_id,caller.id]);
  if(!assigned.rowCount)fail('permission-denied','Grading requires assignment to this exam subject.');
 }
 return e;
}
async function students(client,e){
 return (await client.query(`select s.id,s.name from students s where s.class_id=$1 and s.branch_id=$2 and s.organization_id=$3 and lower(s.status)='active'
  and (not exists(select 1 from student_language_selections l join students st on st.id=l.student_id where st.class_id=$1 and l.class_subject_id=$4)
   or exists(select 1 from student_language_selections l where l.student_id=s.id and l.class_subject_id=$4)) order by s.name,s.id`,[e.class_id,e.branch_id,e.organization_id,e.class_subject_id])).rows;
}
const dto=r=>({id:r.id,studentId:r.student_id,examId:r.exam_id,score:Number(r.score),maximumMarks:Number(r.maximum_marks),version:r.version});
async function workspace(client,caller,id){
 const e=await exam(client,caller,id);
 return {exam:{id:e.id,label:e.exam_label,subject:e.subject,status:e.status,maximumMarks:e.max_marks},students:await students(client,e),
  results:(await client.query('select * from exam_results where exam_id=$1 order by student_id',[e.id])).rows.map(dto),
  history:(await client.query('select a.id,a.result_id as "resultId",a.actor_id as "actorId",a.reason,a.before_state as "before",a.after_state as "after",a.created_at as "createdAt" from exam_result_audit a join exam_results r on r.id=a.result_id where r.exam_id=$1 order by a.created_at desc,a.id',[e.id])).rows};
}
async function save(client,caller,id,input){
 if(!input||!Number.isFinite(input.score)||!Number.isInteger(input.expectedVersion)||input.expectedVersion<0||typeof input.reason!=='string'||!input.reason.trim()||input.reason.length>5000)fail('invalid-argument','Score, expected version and change reason are required.');
 await client.query('begin');
 try{
  const e=await exam(client,caller,id,true);
  if(e.status!=='scheduled')fail('failed-precondition','Cancelled exams cannot be graded.');
  if(!Number.isFinite(Number(e.max_marks))||Number(e.max_marks)<=0)fail('failed-precondition','Configure this exam\'s maximum marks before grading.');
  if(input.score<0||input.score>Number(e.max_marks))fail('invalid-argument','Score must be between zero and the configured maximum marks.');
  if(!(await students(client,e)).some(s=>s.id===input.studentId))fail('permission-denied','Student is not enrolled in this class and subject.');
  const before=(await client.query('select * from exam_results where exam_id=$1 and student_id=$2 for update',[e.id,input.studentId])).rows[0];
  if((before?.version??0)!==input.expectedVersion)fail('already-exists','Result changed. Reload before saving.');
  const r=(await client.query(`insert into exam_results(organization_id,branch_id,academic_year_id,exam_id,student_id,score,maximum_marks,created_by,updated_by)
   values($1,$2,$3,$4,$5,$6,$7,$8,$8) on conflict(student_id,exam_id) do update set score=excluded.score,version=exam_results.version+1,updated_by=excluded.updated_by,updated_at=now() returning *`,[e.organization_id,e.branch_id,e.academic_year_id,e.id,input.studentId,input.score,e.max_marks,caller.id])).rows[0];
  await client.query('insert into exam_result_audit(result_id,actor_id,reason,before_state,after_state) values($1,$2,$3,$4,$5)',[r.id,caller.id,input.reason.trim(),before??{},r]);
  await client.query('commit');return {result:dto(r)};
 }catch(error){await client.query('rollback');throw error;}
}
async function forStudent(client,id){return (await client.query(`select r.id,r.score,r.maximum_marks as "maximumMarks",r.version,e.id as "examId",e.exam_label as "examLabel",e.subject,e.exam_date::text as date,e.status from exam_results r join exam_schedules e on e.id=r.exam_id where r.student_id=$1 order by e.exam_date desc,e.exam_label`,[id])).rows;}
module.exports={workspace,save,forStudent};
