const {createAttendanceService}=require('./attendance');
const managers=['principal','administrator','accountant'];
function createExamService(ErrorType){
 const a=createAttendanceService(ErrorType),fail=(code,message)=>{throw new ErrorType(code,message);};
 function permission(caller,c,cancel=false){a.scope(caller,c,cancel?['principal','administrator']:[...managers,'teacher']);if(caller.role==='teacher'&&c.class_teacher_id!==caller.id)fail('permission-denied','Exam scheduling requires class-teacher assignment.');}
 async function tx(client,work){await client.query('begin');try{const r=await work();await client.query('commit');return r;}catch(e){await client.query('rollback');throw e;}}
 async function get(client,id,lock=false){const e=(await client.query(`select *,exam_date::text as exam_date from exam_schedules where id=$1::uuid${lock?' for update':''}`,[id])).rows[0];if(!e)fail('not-found','Exam not found.');return e;}
 const dto=(e)=>({id:e.id,classId:e.class_id,academicYearId:e.academic_year_id,classSubjectId:e.class_subject_id,subject:e.subject,type:e.exam_type,label:e.exam_label,date:e.exam_date,startTime:e.start_time,endTime:e.end_time,maxMarks:e.max_marks,syllabus:e.syllabus??'',instructions:e.instructions??'',status:e.status,version:e.version,createdBy:e.created_by,updatedBy:e.updated_by});
 async function save(client,caller,input,id=null){
   a.scope(caller,caller,[...managers,'teacher']);
   return tx(client,async()=>{
     const initial=id?await get(client,id):null;const c=await a.schoolClass(client,initial?.class_id??input.classId);permission(caller,c);
     const ay=await a.year(client,c.academic_year_id,true);const before=id?await get(client,id,true):null;
     if(before&&(before.status==='cancelled'||before.version!==input.expectedVersion))fail('already-exists','Exam changed or was cancelled. Reload first.');
     if(before&&(before.class_subject_id!==input.classSubjectId||Number(before.max_marks)!==Number(input.maxMarks))){
       const graded=await client.query('select id from exam_results where exam_id=$1 limit 1',[id]);
       if(graded.rowCount)fail('failed-precondition','Subject and maximum marks cannot change after grading has started.');
     }
     const date=a.dateOnly(input.date);if(date<ay.starts||date>ay.ends)fail('invalid-argument','Exam date is outside the class academic year.');
     if(!['unit_test','test','mid_term','final'].includes(input.type)||typeof input.label!=='string'||!input.label.trim()||input.label.length>80)fail('invalid-argument','Select an exam type and label.');
     if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(input.startTime)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(input.endTime)||input.startTime>=input.endTime)fail('invalid-argument','Valid start/end times are required.');
     if(input.maxMarks!==null&&(!Number.isFinite(input.maxMarks)||input.maxMarks<=0))fail('invalid-argument','Maximum marks must be positive or blank.');
     if(typeof input.syllabus!=='string'||typeof input.instructions!=='string'||input.syllabus.length>5000||input.instructions.length>5000)fail('invalid-argument','Invalid syllabus or instructions.');
     if(typeof input.reason!=='string'||!input.reason.trim())fail('invalid-argument','A scheduling/change reason is required.');
     const subject=(await client.query('select id,subject_name from class_subjects where id=$1 and class_id=$2 and is_active=true',[input.classSubjectId,c.id])).rows[0];
     if(!subject)fail('permission-denied','Select an active subject belonging to this class.');
     const overlaps=await client.query("select id from exam_schedules where class_id=$1 and exam_date=$2 and status='scheduled' and start_time<$4 and end_time>$3 and ($5::uuid is null or id<>$5)",[c.id,date,input.startTime,input.endTime,id]);
     if(overlaps.rowCount)fail('already-exists','This class already has an overlapping exam.');
     const values=[subject.id,subject.subject_name,input.type,input.label.trim(),date,input.startTime,input.endTime,input.maxMarks,input.syllabus.trim(),input.instructions.trim(),caller.id];
     let examId=id;
     if(id)await client.query('update exam_schedules set class_subject_id=$2,subject=$3,exam_type=$4,exam_label=$5,exam_date=$6,start_time=$7,end_time=$8,max_marks=$9,syllabus=$10,instructions=$11,updated_by=$12,updated_at=now(),version=version+1 where id=$1',[id,...values]);
     else examId=(await client.query('insert into exam_schedules(organization_id,branch_id,academic_year_id,class_id,class_subject_id,subject,exam_type,exam_label,exam_date,start_time,end_time,max_marks,syllabus,instructions,created_by,updated_by) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$15) returning id',[c.organization_id,c.branch_id,ay.id,c.id,...values])).rows[0].id;
     const after=await get(client,examId);await client.query('insert into exam_schedule_audit(exam_schedule_id,actor_id,reason,before_state,after_state) values($1,$2,$3,$4::jsonb,$5::jsonb)',[examId,caller.id,input.reason.trim(),JSON.stringify(before??{}),JSON.stringify(after)]);return {exam:dto(after)};
   });
 }
 async function cancel(client,caller,id,input){
   a.scope(caller,caller,['principal','administrator']);
   return tx(client,async()=>{const initial=await get(client,id);const c=await a.schoolClass(client,initial.class_id);permission(caller,c,true);await a.year(client,c.academic_year_id,true);const e=await get(client,id,true);
     if(e.version!==input.expectedVersion||e.status==='cancelled')fail('already-exists','Exam changed. Reload first.');
     if(typeof input.reason!=='string'||!input.reason.trim())fail('invalid-argument','Cancellation reason required.');
     await client.query("update exam_schedules set status='cancelled',version=version+1,updated_by=$2,updated_at=now() where id=$1",[id,caller.id]);
     const after=await get(client,id);await client.query('insert into exam_schedule_audit(exam_schedule_id,actor_id,reason,before_state,after_state) values($1,$2,$3,$4::jsonb,$5::jsonb)',[id,caller.id,input.reason.trim(),JSON.stringify(e),JSON.stringify(after)]);return {exam:dto(after)};
   });
 }
 async function workspace(client,caller,input={}){
   a.scope(caller,caller,[...managers,'teacher','parent']);
   const years=(await client.query('select id,name from academic_years where branch_id=$1 and organization_id=$2 order by start_date desc,id',[caller.branch_id,caller.organization_id])).rows;
   const yearId=input.academicYearId||years[0]?.id;if(yearId&&!years.some((y)=>y.id===yearId))fail('permission-denied','Academic year is outside your branch.');
   let classes=(await client.query('select id,grade,section,class_teacher_id as "classTeacherId" from classes where branch_id=$1 and academic_year_id=$2 order by grade,section',[caller.branch_id,yearId||null])).rows;
   if(caller.role==='parent'){const own=(await client.query('select class_id from students where parent_id=$1 and branch_id=$2',[caller.id,caller.branch_id])).rows;classes=classes.filter(c=>own.some(s=>s.class_id===c.id));}
   if(caller.role==='teacher'){const assigned=(await client.query('select distinct class_id from class_subjects where teacher_id=$1 and branch_id=$2',[caller.id,caller.branch_id])).rows;classes=classes.filter(c=>c.classTeacherId===caller.id||assigned.some(s=>s.class_id===c.id));}
   if(input.classId&&!classes.some(c=>c.id===input.classId))fail('permission-denied','Class is outside your exam access.');
   const classIds=input.classId?[input.classId]:classes.map(c=>c.id);
   const exams=(await client.query('select *,exam_date::text as exam_date from exam_schedules where class_id=any($1::uuid[]) and branch_id=$2 order by exam_schedules.exam_date,start_time,id',[classIds,caller.branch_id])).rows.map(dto);
   const subjects=(await client.query('select id,class_id as "classId",subject_name as name from class_subjects where class_id=any($1::uuid[]) and is_active=true order by subject_name',[classes.map(c=>c.id)])).rows;
   return {years,academicYearId:yearId,classes,subjects,exams,canCancel:['principal','administrator'].includes(caller.role),manageableClassIds:classes.filter(c=>managers.includes(caller.role)||(caller.role==='teacher'&&c.classTeacherId===caller.id)).map(c=>c.id)};
 }
 return {permission,save,cancel,workspace};
}
module.exports={createExamService};
