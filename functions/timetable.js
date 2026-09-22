const MANAGERS = ['principal', 'administrator', 'accountant'];
const {readWorkingCalendar,workingWeight} = require('./working_calendar');
const READERS = [...MANAGERS, 'teacher', 'parent'];
const dayOfWeek = (date) => new Date(date).getUTCDay() || 7;
const today = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date());
function effectiveVersion(versions, classId, date) {
  const eligible = versions.filter((v) => v.classId === classId && v.status === 'published' && date >= v.startDate && date <= v.endDate &&
    (v.kind === 'date' ? v.effectiveFrom === date : v.effectiveFrom <= date));
  return eligible.sort((a,b) => Number(b.kind === 'date') - Number(a.kind === 'date') || b.effectiveFrom.localeCompare(a.effectiveFrom) || b.revision-a.revision)[0];
}
function slotsOn(versions, slots, classId, date) {
  const version = effectiveVersion(versions, classId, date);
  return slots.filter((s) => s.versionId === version?.id && s.dayOfWeek === dayOfWeek(date)).sort((a,b) => a.periodNumber-b.periodNumber);
}
function conflict(a, b) {
  const resource = a.classId === b.classId ? 'Class' : a.teacherId === b.teacherId ? 'Teacher' : a.roomId && a.roomId === b.roomId ? 'Room' : null;
  if (!resource) return null;
  if (!a.startTime || !b.startTime) return `${resource} has a legacy slot without times; configure its timetable first`;
  return a.startTime < b.endTime && b.startTime < a.endTime ? `${resource} time conflict` : null;
}
async function branchSchedule(client, branchId) {
  const versions = (await client.query(`select v.id,v.class_id as "classId",v.revision,v.kind,v.effective_from::text as "effectiveFrom",v.status,v.legacy,v.reason,
    a.start_date::text as "startDate",a.end_date::text as "endDate",v.created_at as "createdAt"
    from timetable_versions v join academic_years a on a.id=v.academic_year_id where v.branch_id=$1`, [branchId])).rows;
  const slots = (await client.query(`select t.id,t.version_id as "versionId",t.class_id as "classId",t.day_of_week as "dayOfWeek",t.period_number as "periodNumber",
    t.teacher_id as "teacherId",u.name as "teacherName",t.subject,t.class_subject_id as "classSubjectId",t.start_time::text as "startTime",t.end_time::text as "endTime",t.room_id as "roomId",r.name as "roomName"
    from timetable t join timetable_versions v on v.id=t.version_id join users u on u.id=t.teacher_id left join timetable_rooms r on r.id=t.room_id
    where v.branch_id=$1 and t.day_of_week between 1 and 7 order by t.day_of_week,t.period_number`, [branchId])).rows;
  return {versions,slots};
}
async function scheduledSlots(client, c, date) {
  const schedule = await branchSchedule(client,c.branch_id);
  return slotsOn(schedule.versions,schedule.slots,c.id,date);
}
function createTimetableService(ErrorType) {
  const fail = (code,message) => {throw new ErrorType(code,message);};
  function scope(caller, entity, roles = MANAGERS) {
    if (!caller || !roles.includes(caller.role) || !caller.branch_id || caller.branch_id !== entity.branch_id || caller.organization_id !== entity.organization_id) fail('permission-denied','Timetable access denied for this branch and role.');
  }
  function dateOnly(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10) !== value) fail('invalid-argument','A valid date is required.');
    return value;
  }
  async function schoolClass(client,id) {
    const row = (await client.query(`select c.*,a.start_date::text as starts,a.end_date::text as ends from classes c join academic_years a on a.id=c.academic_year_id where c.id=$1::uuid`, [id])).rows[0];
    if (!row) fail('not-found','Class not found.'); return row;
  }
  async function transaction(client,action) {
    await client.query('begin'); try {const result = await action(); await client.query('commit'); return result;} catch(e) {await client.query('rollback'); throw e;}
  }
  async function lock(client,c) {
    // One branch publisher at a time; AY lock also serializes attendance's assignment snapshots.
    await client.query('select pg_advisory_xact_lock(hashtextextended($1,0))', [`timetable:${c.branch_id}`]);
    await client.query('select id from academic_years where id=$1 for update', [c.academic_year_id]);
  }
  async function audit(client,caller,versionId,action,reason,before,after) {
    await client.query('insert into timetable_audit(branch_id,actor_id,version_id,action,reason,before_state,after_state) values($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb)', [caller.branch_id,caller.id,versionId,action,reason,JSON.stringify(before),JSON.stringify(after)]);
  }
  async function createRoom(client,caller,input) {
    scope(caller,caller);
    const name = typeof input.name === 'string' ? input.name.trim() : '';
    if (!name || name.length > 100) fail('invalid-argument','Room name is required (up to 100 characters).');
    return transaction(client,async () => {
      const room = (await client.query('insert into timetable_rooms(branch_id,organization_id,name,created_by) values($1,$2,$3,$4) returning id,name', [caller.branch_id,caller.organization_id,name,caller.id])).rows[0];
      await audit(client,caller,null,'room_created','Room created',{},room); return {room};
    });
  }
  async function createVersion(client,caller,input) {
    scope(caller,caller);
    const c = await schoolClass(client,input.classId); scope(caller,c);
    const effectiveFrom = dateOnly(input.effectiveFrom);
    if (effectiveFrom < today() || effectiveFrom < c.starts || effectiveFrom > c.ends) fail('invalid-argument','Effective date must be today or later and within the class academic year.');
    if (!['weekly','date'].includes(input.kind)) fail('invalid-argument','Choose weekly or one-date timetable.');
    if (typeof input.reason !== 'string' || !input.reason.trim() || input.reason.length > 2000) fail('invalid-argument','A revision reason is required.');
    if (!Array.isArray(input.slots) || input.slots.length > 210) fail('invalid-argument','Invalid timetable slots.');
    const keys = new Set();
    for (const s of input.slots) {
      if (!Number.isInteger(s.dayOfWeek) || s.dayOfWeek < 1 || s.dayOfWeek > 7 || !Number.isInteger(s.periodNumber) || s.periodNumber < 1 || s.periodNumber > 30 ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.startTime) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.endTime) || s.startTime >= s.endTime) fail('invalid-argument','Every slot needs a valid weekday, period and start/end time.');
      if (input.kind === 'date' && s.dayOfWeek !== dayOfWeek(effectiveFrom)) fail('invalid-argument','One-date slots must use that date\'s weekday.');
      const key = `${s.dayOfWeek}:${s.periodNumber}`;
      if (keys.has(key)) fail('invalid-argument','Duplicate slot in this revision.'); keys.add(key);
    }
    return transaction(client,async () => {
      await lock(client,c);
      const subjects = (await client.query('select id,subject_name from class_subjects where class_id=$1 and is_active=true', [c.id])).rows;
      const teachers = (await client.query("select id from users where branch_id=$1 and organization_id=$2 and lower(role) in ('teacher','principal') and is_active=true", [c.branch_id,c.organization_id])).rows;
      const rooms = (await client.query('select id from timetable_rooms where branch_id=$1 and organization_id=$2', [c.branch_id,c.organization_id])).rows;
      for (const s of input.slots) {
        if (!subjects.some((v) => v.id === s.classSubjectId) || !teachers.some((v) => v.id === s.teacherId) || (s.roomId && !rooms.some((r) => r.id === s.roomId))) fail('permission-denied','Subject, teacher and room must belong to this class or branch.');
      }
      const version = (await client.query(`insert into timetable_versions(class_id,organization_id,branch_id,academic_year_id,revision,kind,effective_from,reason,created_by)
        values($1,$2,$3,$4,(select coalesce(max(revision),0)+1 from timetable_versions where class_id=$1),$5,$6,$7,$8) returning id,revision,status`, [c.id,c.organization_id,c.branch_id,c.academic_year_id,input.kind,effectiveFrom,input.reason.trim(),caller.id])).rows[0];
      for (const s of input.slots) await client.query(`insert into timetable(version_id,class_id,organization_id,branch_id,day_of_week,period_number,class_subject_id,subject,teacher_id,start_time,end_time,room_id)
        values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`, [version.id,c.id,c.organization_id,c.branch_id,s.dayOfWeek,s.periodNumber,s.classSubjectId,subjects.find((v) => v.id === s.classSubjectId).subject_name,s.teacherId,s.startTime,s.endTime,s.roomId || null]);
      await audit(client,caller,version.id,'draft_created',input.reason.trim(),{}, {version,slots:input.slots}); return {version};
    });
  }
  async function publish(client,caller,id) {
    scope(caller,caller);
    const v = (await client.query('select * from timetable_versions where id=$1::uuid', [id])).rows[0];
    if (!v) fail('not-found','Timetable revision not found.'); scope(caller,v);
    const c = await schoolClass(client,v.class_id);
    return transaction(client,async () => {
      await lock(client,c);
      const schedule = await branchSchedule(client,c.branch_id);
      const candidate = schedule.versions.find((item) => item.id === id);
      if (candidate.status === 'published') return {version: candidate};
      if (candidate.effectiveFrom < today()) fail('failed-precondition','This draft is in the past. Create a new revision.');
      const before = {...candidate}; candidate.status = 'published';
      const invalid = await client.query(`select t.id from timetable t join users u on u.id=t.teacher_id join class_subjects s on s.id=t.class_subject_id
        left join timetable_rooms r on r.id=t.room_id where t.version_id=$1 and (u.branch_id<>$2 or u.organization_id<>$3 or u.is_active is not true
          or lower(u.role) not in ('teacher','principal') or s.class_id<>$4 or s.is_active is not true
          or (t.room_id is not null and (r.branch_id<>$2 or r.organization_id<>$3)))`, [id,c.branch_id,c.organization_id,c.id]);
      if (invalid.rowCount) fail('failed-precondition','An assigned subject, teacher or room is no longer valid. Create a corrected revision.');
      const classIds = [...new Set(schedule.versions.map((item) => item.classId))];
      const end = candidate.kind === 'date' ? candidate.effectiveFrom : candidate.endDate;
      // Validate only dates on which this revision wins, including future revisions and one-day overrides.
      for (let d = new Date(candidate.effectiveFrom); d.toISOString().slice(0,10) <= end; d.setUTCDate(d.getUTCDate()+1)) {
        const date = d.toISOString().slice(0,10);
        if (effectiveVersion(schedule.versions,c.id,date)?.id !== id) continue;
        const own = slotsOn(schedule.versions,schedule.slots,c.id,date);
        const others = classIds.filter((classId) => classId !== c.id).flatMap((classId) => slotsOn(schedule.versions,schedule.slots,classId,date));
        for (let i=0;i<own.length;i++) for (const other of [...own.slice(i+1),...others]) {
          const message = conflict(own[i],other);
          if (message) fail('failed-precondition',`${message} on ${date}, periods ${own[i].periodNumber} and ${other.periodNumber}.`);
        }
      }
      await client.query("update timetable_versions set status='published',published_by=$2,published_at=now() where id=$1", [id,caller.id]);
      await audit(client,caller,id,'published',candidate.reason,before,candidate); return {version:candidate};
    });
  }
  async function workspace(client,caller,input={}) {
    scope(caller,caller,READERS);
    const date = dateOnly(input.date || today());
    const years = (await client.query('select id,name,start_date::text as "startDate",end_date::text as "endDate" from academic_years where branch_id=$1 and organization_id=$2 order by start_date desc', [caller.branch_id,caller.organization_id])).rows;
    const yearId = input.academicYearId || years[0]?.id;
    if (yearId && !years.some((y) => y.id === yearId)) fail('permission-denied','Academic year belongs to another branch.');
    let classes = (await client.query('select id,grade,section,class_teacher_id as "classTeacherId" from classes where academic_year_id=$1 and branch_id=$2 order by grade,section', [yearId || null,caller.branch_id])).rows;
    const schedule = await branchSchedule(client,caller.branch_id);
    if (caller.role === 'teacher') classes = classes.filter((c) => c.classTeacherId === caller.id || slotsOn(schedule.versions,schedule.slots,c.id,date).some((s) => s.teacherId === caller.id));
    if (caller.role === 'parent') {
      const children = (await client.query('select class_id from students where parent_id=$1 and branch_id=$2', [caller.id,caller.branch_id])).rows;
      classes = classes.filter((c) => children.some((st) => st.class_id === c.id));
    }
    if (input.classId && !classes.some((c) => c.id === input.classId)) fail('permission-denied','Class is outside your timetable access.');
    const classId = input.classId || '';
    const canManage = MANAGERS.includes(caller.role);
    const versions = canManage ? schedule.versions.filter((v) => v.classId === classId).sort((a,b) => b.revision-a.revision) : [];
    const selected = effectiveVersion(schedule.versions,classId,date);
    const calendar = yearId ? await readWorkingCalendar(client,yearId) : null;
    const nonWorkingDay = Boolean(calendar?.configured && workingWeight(calendar,date)===0);
    const effectiveSlots = nonWorkingDay ? [] : slotsOn(schedule.versions,schedule.slots,classId,date);
    const subjects = canManage && classId ? (await client.query('select id,subject_name as name from class_subjects where class_id=$1 and is_active=true order by subject_name', [classId])).rows : [];
    const teachers = canManage ? (await client.query("select id,name from users where branch_id=$1 and organization_id=$2 and lower(role) in ('teacher','principal') and is_active=true order by name", [caller.branch_id,caller.organization_id])).rows : [];
    const rooms = canManage ? (await client.query('select id,name from timetable_rooms where branch_id=$1 order by name', [caller.branch_id])).rows : [];
    return {years,academicYearId:yearId,classes,subjects,teachers,rooms,date,canManage,versions,nonWorkingDay,
      slots:canManage ? schedule.slots.filter((s) => s.classId === classId) : [],effectiveSlots,effectiveVersion:selected || null};
  }
  return {scope,createRoom,createVersion,publish,workspace};
}
module.exports = {createTimetableService,effectiveVersion,slotsOn,conflict,scheduledSlots,branchSchedule};
