const {createAttendanceService} = require('./attendance');

function createLeaveService(ErrorType) {
  const attendance = createAttendanceService(ErrorType);
  const fail = (code,message) => {throw new ErrorType(code,message);};
  const managers = ['principal','administrator'];
  const roles = [...managers,'teacher','parent'];
  const reason = (value) => {
    if (typeof value !== 'string' || !value.trim() || value.length > 2000) fail('invalid-argument','A non-empty reason of at most 2000 characters is required.');
    return value.trim();
  };
  function canDecide(caller, request, schoolClass) {
    attendance.scope(caller,request,[...managers,'teacher']);
    if (!managers.includes(caller.role) && (request.leave_type !== 'student' || schoolClass?.class_teacher_id !== caller.id)) fail('permission-denied','Leave approval requires class-teacher or school management access.');
  }
  async function row(client,id) {
    const request=(await client.query('select *,from_date::text as from_date,to_date::text as to_date from leave_requests where id=$1::uuid',[id])).rows[0];
    if (!request) fail('not-found','Leave request not found.');
    return request;
  }
  async function create(client,caller,input) {
    attendance.scope(caller,caller,roles);
    if (input.requesterId && input.requesterId !== caller.id) fail('permission-denied','Requester must be the signed-in user.');
    const type=input.leaveType ?? 'student';
    if (!['student','staff'].includes(type)) fail('invalid-argument','Invalid leave type.');
    const from=attendance.dateOnly(input.fromDate), to=attendance.dateOnly(input.toDate), note=reason(input.reason);
    if (to < from || (Date.parse(to)-Date.parse(from))/86400000 > 365) fail('invalid-argument','Leave must cover a valid range of at most 366 days.');
    await client.query('begin');
    try {
      let st=null,c=null;
      if (type === 'student') {
        st=(await client.query('select * from students where id=$1::uuid',[input.studentId])).rows[0];
        if (!st) fail('not-found','Student not found.');
        attendance.scope(caller,st,roles);
        if (caller.role === 'parent' && st.parent_id !== caller.id) fail('permission-denied','You can request leave only for your own child.');
        if (String(st.status).toLowerCase() !== 'active') fail('failed-precondition','Student is not actively enrolled.');
        c=await attendance.schoolClass(client,st.class_id);
        if (caller.role === 'teacher' && c.class_teacher_id !== caller.id) fail('permission-denied','Only the class teacher can submit leave for this class.');
        if (input.classId && input.classId !== c.id) fail('permission-denied','Student class does not match.');
      } else if (caller.role === 'parent') fail('permission-denied','Parents cannot request staff leave.');
      const ay=await attendance.year(client,c?.academic_year_id ?? input.academicYearId,true);
      attendance.scope(caller,ay,roles);
      if (from < ay.starts || to > ay.ends) fail('invalid-argument','Leave dates must be within the academic year.');
      const overlap=await client.query(`select 1 from leave_requests where academic_year_id=$1 and status in ('pending','approved') and leave_type=$2
        and (($3::uuid is not null and student_id=$3) or ($3::uuid is null and requester_id=$4)) and from_date <= $5 and to_date >= $6`,[ay.id,type,st?.id ?? null,caller.id,to,from]);
      if (overlap.rowCount) fail('already-exists','A pending or approved request overlaps these dates.');
      const inserted=(await client.query(`insert into leave_requests(organization_id,branch_id,academic_year_id,student_id,class_id,requester_id,leave_type,from_date,to_date,reason)
        values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning id`,[ay.organization_id,ay.branch_id,ay.id,st?.id ?? null,c?.id ?? null,caller.id,type,from,to,note])).rows[0];
      await client.query('commit');return {id:inserted.id,status:'pending',version:1};
    } catch(e) {await client.query('rollback');throw e;}
  }
  async function applyEffects(client,caller,request,ay,c) {
    const config=await attendance.calendar(client,ay.id);
    const result=[];
    for (let d=new Date(request.from_date);d.toISOString().slice(0,10)<=request.to_date;d.setUTCDate(d.getUTCDate()+1)) {
      const date=d.toISOString().slice(0,10);let state='applied';const details=[];
      const prior=(await client.query('select details from leave_attendance_effects where leave_request_id=$1 and date=$2',[request.id,date])).rows[0]?.details ?? [];
      if (request.leave_type !== 'student') state='not_applicable';
      else if (!config.configured) state='waiting_calendar';
      else if (!attendance.weight(config,date)) state='non_working_day';
      else if (date > attendance.today()) state='deferred_date';
      else {
        const period=ay.attendance_mode === 'per_period';
        if (!['per_day','per_period'].includes(ay.attendance_mode)) fail('failed-precondition','Attendance mode is not configured.');
        const selection=period ? await attendance.periodSelection(client,c,date) : null;
        if (period && !selection.configured) state='waiting_periods';
        else {
          const periods=period ? selection.periods : [{periodNumber:null,teacherId:c.class_teacher_id}];
          for (const p of periods) {
            const applied=prior.find((d)=>d.periodNumber===p.periodNumber&&d.state==='applied');
            // Finalize outstanding effects only; later authorized corrections remain authoritative.
            if (applied) {details.push(applied);continue;}
            const table=period ? 'period_attendance' : 'attendance';
            const existing=(await client.query(`select id,status,version from ${table} where student_id=$1 and class_id=$2 and date=$3${period?' and period_number=$4':''} for update`,period?[request.student_id,c.id,date,p.periodNumber]:[request.student_id,c.id,date])).rows[0];
            if (existing?.status === 'leave') {details.push({periodNumber:p.periodNumber,state:'applied',recordId:existing.id});continue;}
            // Approval is separate from attendance authority: never impersonate another teacher.
            if (!managers.includes(caller.role) && p.teacherId !== caller.id) {
              state='pending_manager';details.push({periodNumber:p.periodNumber,state:'pending_manager'});continue;
            }
            const saved=await attendance.write(client,caller,{id:existing?.id,classId:c.id,studentId:request.student_id,date,periodNumber:p.periodNumber,status:'leave',expectedVersion:existing?.version,
              reason:`Approved leave ${request.id}: ${request.reason}`},period,Boolean(existing),false);
            details.push({periodNumber:p.periodNumber,state:'applied',recordId:saved.record.id});
          }
        }
      }
      await client.query(`insert into leave_attendance_effects(leave_request_id,date,state,details) values($1,$2,$3,$4::jsonb)
        on conflict(leave_request_id,date) do update set state=excluded.state,details=excluded.details,updated_at=now()`,[request.id,date,state,JSON.stringify(details)]);
      result.push({date,state,details});
    }
    return result;
  }
  async function decide(client,caller,id,input,finalize=false) {
    attendance.scope(caller,caller,[...managers,'teacher']);
    let request=await row(client,id);
    attendance.scope(caller,request,[...managers,'teacher']);
    await client.query('begin');
    try {
      const ay=await attendance.year(client,request.academic_year_id,true);
      await client.query('select id from leave_requests where id=$1 for update',[id]);
      request=await row(client,id);
      const c=request.class_id ? await attendance.schoolClass(client,request.class_id) : null;
      canDecide(caller,request,c);
      if (finalize && !managers.includes(caller.role)) fail('permission-denied','Principal or Administrator must finalize pending attendance effects.');
      if (input.expectedVersion !== request.version) fail('already-exists','Leave request changed. Reload before deciding.');
      const before={status:request.status,version:request.version};
      if (finalize) {
        if (request.status !== 'approved') fail('failed-precondition','Only approved leave can be finalized.');
      } else {
        if (!['approved','rejected'].includes(input.status)) fail('invalid-argument','Choose approved or rejected.');
        if (request.status !== 'pending') fail('already-exists','This request has already been decided.');
        const comment=input.comment ?? input.approverComment;
        if (comment != null && (typeof comment !== 'string' || comment.length > 2000)) fail('invalid-argument','Decision comment must be text of at most 2000 characters.');
        if (input.status === 'rejected') reason(comment);
        await client.query('update leave_requests set status=$2,approver_id=$3,approver_comment=$4,version=version+1,updated_at=now() where id=$1',
          [id,input.status,caller.id,comment?.trim() || null]);
        request.status=input.status;request.version++;
      }
      const effects=request.status === 'approved' ? await applyEffects(client,caller,request,ay,c) : [];
      const after={id,status:request.status,version:request.version,effects};
      await client.query('insert into leave_decision_history(leave_request_id,actor_id,action,before_state,after_state) values($1,$2,$3,$4::jsonb,$5::jsonb)',[id,caller.id,finalize?'finalize_attendance':request.status,JSON.stringify(before),JSON.stringify(after)]);
      await client.query('commit');return after;
    } catch(e) {await client.query('rollback');throw e;}
  }
  async function workspace(client,caller) {
    attendance.scope(caller,caller,roles);
    const years=(await client.query('select id,name from academic_years where branch_id=$1 and organization_id=$2 order by start_date desc',[caller.branch_id,caller.organization_id])).rows;
    const students=(await client.query(`select s.id,s.name,c.grade,c.section,c.academic_year_id as "academicYearId" from students s join classes c on c.id=s.class_id
      where s.branch_id=$1 and s.organization_id=$2 and lower(s.status)='active' and ($3 in ('principal','administrator') or ($3='parent' and s.parent_id=$4) or ($3='teacher' and c.class_teacher_id=$4)) order by s.name`,[caller.branch_id,caller.organization_id,caller.role,caller.id])).rows;
    const requests=(await client.query(`select l.id,l.version,l.status,l.leave_type as "leaveType",l.from_date::text as "fromDate",l.to_date::text as "toDate",l.reason,l.approver_comment as comment,
      s.name as "studentName",u.name as "requesterName",l.requester_id as "requesterId",l.student_id as "studentId",l.academic_year_id as "academicYearId",c.grade,c.section,
      ($3 in ('principal','administrator') or ($3='teacher' and c.class_teacher_id=$4)) as "canDecide",
      coalesce((select jsonb_agg(jsonb_build_object('date',e.date,'state',e.state,'details',e.details) order by e.date) from leave_attendance_effects e where e.leave_request_id=l.id),'[]') as effects
      from leave_requests l join users u on u.id=l.requester_id left join students s on s.id=l.student_id left join classes c on c.id=l.class_id
      where l.branch_id=$1 and l.organization_id=$2 and ($3 in ('principal','administrator') or l.requester_id=$4 or ($3='parent' and s.parent_id=$4) or ($3='teacher' and c.class_teacher_id=$4)) order by l.created_at desc`,[caller.branch_id,caller.organization_id,caller.role,caller.id])).rows;
    return {years,students,requests,canFinalize:managers.includes(caller.role)};
  }
  return {create,decide,workspace,canDecide,applyEffects};
}
module.exports={createLeaveService};
