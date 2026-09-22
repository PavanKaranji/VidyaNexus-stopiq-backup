const {ApiError}=require('./errors');
const {createAttendanceService}=require('../../../functions/attendance');
const {scheduledSlots}=require('../../../functions/timetable');
const {readWorkingCalendar,workingWeight}=require('../../../functions/working_calendar');
const a=createAttendanceService(ApiError);
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
const fail=(code,message)=>{throw new ApiError(code,message);};
async function tx(client,work){await client.query('begin');try{const value=await work();await client.query('commit');return value;}catch(e){await client.query('rollback');throw e;}}
function permission(caller,c,slot,publish=false){
 a.scope(caller,c,['principal','teacher']);
 if(caller.role==='principal'||c.class_teacher_id===caller.id)return;
 if(!publish&&slot?.teacherId===caller.id)return;
 fail('permission-denied',publish?'Only the assigned Class Teacher or Principal can publish.':'This period is not assigned to you.');
}
async function slots(client,c,date){
 const selected=await client.query('select 1 from attendance_period_days where class_id=$1 and date=$2',[c.id,date]);
 if(selected.rowCount)return (await client.query(`select p.timetable_id as id,p.period_number as "periodNumber",p.teacher_id as "teacherId",t.subject,t.class_subject_id as "classSubjectId"
 from attendance_actual_periods p join timetable t on t.id=p.timetable_id where p.class_id=$1 and p.date=$2 order by p.period_number`,[c.id,date])).rows;
 const calendar=await readWorkingCalendar(client,c.academic_year_id);
 if(calendar.configured&&workingWeight(calendar,date)===0)return [];
 return scheduledSlots(client,c,date);
}
async function entry(client,id){const e=(await client.query('select *,date::text as date from school_class_windows where id=$1',[id])).rows[0];if(!e)fail('not-found','Class Window entry not found.');return e;}
function snapshot(e){return {id:e.id,classId:e.class_id,date:e.date,periodNumber:e.period_number,subject:e.subject,topic:e.topic,homework:e.homework,syllabusReference:e.syllabus_reference,version:e.version,timetableId:e.timetable_id};}
async function save(client,caller,input){
 const c=await a.schoolClass(client,input.classId);a.scope(caller,c,['principal','teacher']);
 const date=a.dateOnly(input.date);if(date!==today())fail('failed-precondition','Past and future Class Window logs are read-only.');
 for(const k of ['topic','homework','syllabusReference','reason'])if(typeof input[k]!=='string'||input[k].length>5000)fail('invalid-argument','Invalid Class Window content.');
 if(!input.topic.trim()||!input.reason.trim())fail('invalid-argument','Topic and change reason are required.');
 return tx(client,async()=>{
  const ay=await a.year(client,c.academic_year_id,true);if(date<ay.starts||date>ay.ends)fail('invalid-argument','Date is outside the class academic year.');
  const slot=(await slots(client,c,date)).find(s=>s.periodNumber===input.periodNumber);if(!slot)fail('failed-precondition','Select a real teaching period for this date.');permission(caller,c,slot);
  const before=(await client.query('select *,date::text as date from school_class_windows where class_id=$1 and date=$2 and period_number=$3 for update',[c.id,date,input.periodNumber])).rows[0];
  if((before?.version??0)!==input.expectedVersion)fail('already-exists','This draft changed. Reload before saving.');
  const row=(await client.query(`insert into school_class_windows(organization_id,branch_id,academic_year_id,class_id,timetable_id,date,period_number,subject,topic,homework,syllabus_reference,created_by,updated_by)
    values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$12)
    on conflict(class_id,date,period_number) do update set timetable_id=excluded.timetable_id,subject=excluded.subject,topic=excluded.topic,homework=excluded.homework,syllabus_reference=excluded.syllabus_reference,updated_by=excluded.updated_by,updated_at=now(),version=school_class_windows.version+1 returning id`,[c.organization_id,c.branch_id,ay.id,c.id,slot.id,date,slot.periodNumber,slot.subject,input.topic.trim(),input.homework.trim(),input.syllabusReference.trim(),caller.id])).rows[0];
  const after=await entry(client,row.id);await audit(client,caller,row.id,'draft_saved',input.reason,before,after);
  return {entry:snapshot(after),publishedVersion:after.published_version};
 });
}
async function audit(c,u,id,action,reason,before,after){await c.query('insert into school_class_window_audit(class_window_id,actor_id,action,reason,before_state,after_state) values($1,$2,$3,$4,$5,$6)',[id,u.id,action,reason.trim(),before??{},after]);}
async function publish(client,caller,id,input){
 const initial=await entry(client,id),c=await a.schoolClass(client,initial.class_id);permission(caller,c,null,true);
 return tx(client,async()=>{
  await a.year(client,c.academic_year_id,true);const before=await entry(client,id);
  if(before.version!==input.expectedVersion)fail('already-exists','Draft changed. Reload before publishing.');
  if(before.published_version===before.version)return {entry:snapshot(before),replayed:true,notifications:0};
  if(typeof input.reason!=='string'||!input.reason.trim())fail('invalid-argument','Publication reason is required.');
  const content=snapshot(before);
  await client.query('update school_class_windows set published_snapshot=$2,published_version=version,published_by=$3,published_at=now() where id=$1',[id,content,caller.id]);
  const children=(await client.query("select s.id,s.parent_id from students s join users u on u.id=s.parent_id where s.class_id=$1 and s.status='active' and u.is_active and u.role='parent'",[c.id])).rows;
  for(const child of children){
   const n=(await client.query(`insert into notifications(organization_id,branch_id,user_id,title,message,type,class_id,student_id,metadata,created_by)
    values($1,$2,$3,$4,$5,'class_window',$6,$7,$8,$9) returning id`,[c.organization_id,c.branch_id,child.parent_id,`${content.subject}: class update`,content.topic,c.id,child.id,JSON.stringify({classWindowId:id,studentId:child.id,date:content.date,version:content.version}),caller.id])).rows[0];
   await client.query('insert into notification_push_deliveries(notification_id,device_id) select $1,id from push_devices where user_id=$2 and is_active on conflict do nothing',[n.id,child.parent_id]);
  }
  await audit(client,caller,id,'published',input.reason,before,await entry(client,id));return {entry:content,replayed:false,notifications:children.length};
 });
}
async function workspace(client,caller,input={}){
 a.scope(caller,caller,['principal','teacher','parent']);
 const years=(await client.query('select id,name from academic_years where branch_id=$1 order by start_date desc,id',[caller.branch_id])).rows;
 const yearId=input.academicYearId||years[0]?.id;if(yearId&&!years.some(y=>y.id===yearId))fail('permission-denied','Year is outside your branch.');
 let classes=(await client.query('select id,grade,section,class_teacher_id as "classTeacherId" from classes where branch_id=$1 and academic_year_id=$2 order by grade,section',[caller.branch_id,yearId??null])).rows;
 if(caller.role==='parent'){const children=(await client.query('select class_id from students where parent_id=$1 and branch_id=$2',[caller.id,caller.branch_id])).rows;classes=classes.filter(c=>children.some(s=>s.class_id===c.id));}
 if(caller.role==='teacher'){const assigned=(await client.query('select distinct class_id from timetable where teacher_id=$1 and branch_id=$2 union select class_id from class_subjects where teacher_id=$1 and branch_id=$2 and is_active',[caller.id,caller.branch_id])).rows;classes=classes.filter(c=>c.classTeacherId===caller.id||assigned.some(s=>s.class_id===c.id));}
 const classId=input.classId||classes[0]?.id;if(classId&&!classes.some(c=>c.id===classId))fail('permission-denied','Class is outside your access.');
 const date=a.dateOnly(input.date||today());if(!classId)return {years,academicYearId:yearId,classes,classId:null,date,slots:[],entries:[],canPublish:false};
 const c=await a.schoolClass(client,classId);
 const entries=(await client.query('select *,date::text as date from school_class_windows where class_id=$1 and date=$2 order by period_number',[classId,date])).rows;
 const periods=await slots(client,c,date);
 return {years,academicYearId:yearId,classes,classId,date,canPublish:caller.role==='principal'||c.class_teacher_id===caller.id,
  slots:periods.map(s=>({...s,canEdit:caller.role!=='parent'&&date===today()&&(caller.role==='principal'||c.class_teacher_id===caller.id||s.teacherId===caller.id)})),
  entries:caller.role==='parent'?entries.filter(e=>e.published_snapshot).map(e=>e.published_snapshot):entries.map(e=>({...snapshot(e),publishedVersion:e.published_version}))};
}
module.exports={save,publish,workspace,permission};
