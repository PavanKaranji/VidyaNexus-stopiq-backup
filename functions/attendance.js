// Shared by the Neon REST routes and the old operation-name entry point.
const {scheduledSlots} = require('./timetable');
const {readWorkingCalendar,publishedOverrides} = require('./working_calendar');
function createAttendanceService(ErrorType) {
  const fail = (code, message) => { throw new ErrorType(code, message); };
  const role = (caller) => String(caller?.role ?? '').trim().toLowerCase();
  const managers = ['principal', 'administrator'];
  function scope(caller, entity, roles) {
    if (!caller || !roles.includes(role(caller)) || caller.branch_id !== entity.branch_id ||
        caller.organization_id !== entity.organization_id) fail('permission-denied', 'Attendance access denied for this branch and role.');
  }
  function dateOnly(value) {
    const s = String(value ?? '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) || new Date(s).toISOString().slice(0, 10) !== s) {
      fail('invalid-argument', 'A valid YYYY-MM-DD date is required.');
    }
    return s;
  }
  const today = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date());
  const weekday = (date) => new Date(date).getUTCDay() || 7;
  async function year(client, id, lock = false) {
    const {rows} = await client.query(`select *, start_date::text as starts, end_date::text as ends from academic_years where id=$1::uuid${lock ? ' for update' : ''}`, [id]);
    if (!rows[0]) fail('not-found', 'Academic year not found.');
    return rows[0];
  }
  async function schoolClass(client, id) {
    const {rows} = await client.query('select * from classes where id=$1::uuid', [id]);
    if (!rows[0]) fail('not-found', 'Class not found.');
    return rows[0];
  }
  function within(date, ay) {
    if (date < ay.starts || date > ay.ends) fail('invalid-argument', 'Date is outside the selected academic year.');
  }
  async function assignment(client, caller, c, date, periodNumber) {
    scope(caller, c, [...managers, 'teacher']);
    if (managers.includes(role(caller))) return;
    if (periodNumber == null) {
      if (c.class_teacher_id !== caller.id) fail('permission-denied', 'Daily attendance requires class-teacher assignment for this class.');
    } else {
      const {rowCount} = await client.query(`select 1 from attendance_actual_periods where class_id=$1::uuid and date=$2::date and period_number=$3 and teacher_id=$4::uuid`, [c.id, date, periodNumber, caller.id]);
      if (!rowCount) fail('permission-denied', 'Period attendance requires your timetable assignment for this period.');
    }
  }
  async function calendar(client, ayId) {
    return readWorkingCalendar(client,ayId);
  }
  function weight(config, date) {
    return config.overrides.find((o) => o.date === date)?.weight ?? (config.workingWeekdays.includes(weekday(date)) ? 1 : 0);
  }
  async function periodSelection(client, c, date) {
    const day = (await client.query('select version from attendance_period_days where class_id=$1 and date=$2', [c.id, date])).rows[0];
    const periods = (await client.query(`select period_number as "periodNumber",teacher_id as "teacherId",subject,timetable_id as "timetableId"
      from attendance_actual_periods where class_id=$1 and date=$2 order by period_number`, [c.id, date])).rows;
    return {configured: Boolean(day), version: day?.version ?? 0, periods};
  }
  async function savePeriods(client, caller, input) {
    await client.query('begin');
    try {
      const c = await schoolClass(client, input.classId);
      scope(caller, c, ['principal']);
      const ay = await year(client, c.academic_year_id, true);
      const date = dateOnly(input.date); within(date, ay);
      if (date > today()) fail('invalid-argument', 'Confirm periods only once the date has arrived.');
      if (ay.attendance_mode !== 'per_period') fail('failed-precondition', 'This academic year does not use period attendance.');
      const config = await calendar(client, ay.id);
      if (!config.configured || weight(config, date) === 0) fail('failed-precondition', 'Configure this date as a working day first.');
      const numbers = input.periodNumbers;
      if (!Array.isArray(numbers) || numbers.length > 30 || numbers.some((n) => !Number.isInteger(n) || n < 1 || n > 30) || new Set(numbers).size !== numbers.length) fail('invalid-argument', 'Select distinct valid periods.');
      const before = await periodSelection(client, c, date);
      if (input.expectedVersion !== before.version) fail('already-exists', 'Period selection changed. Reload before saving.');
      if (typeof input.reason !== 'string' || !input.reason.trim()) fail('invalid-argument', 'A confirmation or change reason is required.');
      const scheduled = await scheduledSlots(client,c,date);
      // Retain the confirmed assignment snapshot when the weekly timetable subsequently changes.
      const selected = numbers.map((n) => {
        const prior = before.periods.find((p) => p.periodNumber === n);
        const t = scheduled.find((p) => p.periodNumber === n);
        if (!prior && !t) fail('failed-precondition', `Period ${n} has no same-branch timetable assignment.`);
        return prior ?? {periodNumber:n, teacherId:t.teacherId, subject:t.subject, timetableId:t.id};
      });
      const marked = (await client.query('select distinct period_number from period_attendance where class_id=$1 and date=$2', [c.id,date])).rows;
      if (marked.some((p) => !numbers.includes(p.period_number))) fail('failed-precondition', 'A marked period cannot be removed from the confirmed selection.');
      await client.query(`insert into attendance_period_days(class_id,date,organization_id,branch_id,academic_year_id,confirmed_by)
        values($1,$2,$3,$4,$5,$6) on conflict(class_id,date) do update set confirmed_by=excluded.confirmed_by,confirmed_at=now(),version=attendance_period_days.version+1`, [c.id,date,c.organization_id,c.branch_id,ay.id,caller.id]);
      await client.query('delete from attendance_actual_periods where class_id=$1 and date=$2 and not(period_number=any($3::int[]))', [c.id,date,numbers]);
      for (const p of selected) await client.query(`insert into attendance_actual_periods(class_id,date,period_number,teacher_id,subject,timetable_id)
        values($1,$2,$3,$4,$5,$6) on conflict(class_id,date,period_number) do nothing`, [c.id,date,p.periodNumber,p.teacherId,p.subject,p.timetableId]);
      const after = await periodSelection(client,c,date);
      await client.query('insert into attendance_period_selection_history(class_id,date,actor_id,reason,before_state,after_state) values($1,$2,$3,$4,$5::jsonb,$6::jsonb)', [c.id,date,caller.id,input.reason.trim(),JSON.stringify(before),JSON.stringify(after)]);
      await client.query('commit'); return after;
    } catch(e) {await client.query('rollback'); throw e;}
  }
  async function saveCalendar(client, caller, input) {
    await client.query('begin');
    try {
      const ay = await year(client, input.academicYearId, true);
      scope(caller, ay, ['principal']);
      const days = input.workingWeekdays;
      if (!Array.isArray(days) || !days.length || days.length > 7 || days.some((d) => !Number.isInteger(d) || d < 1 || d > 7) || new Set(days).size !== days.length) fail('invalid-argument', 'Select distinct working weekdays, Monday (1) through Sunday (7).');
      const overrides = input.overrides;
      if (!Array.isArray(overrides) || overrides.length > 730) fail('invalid-argument', 'Invalid calendar overrides.');
      const dates = new Set();
      for (const o of overrides) {
        const date = dateOnly(o.date); within(date, ay);
        if (dates.has(date) || ![0, 0.5, 1].includes(o.weight) || typeof o.title !== 'string' || !o.title.trim() || o.title.length > 200) fail('invalid-argument', 'Each override needs a unique date, title and weight of 0, 0.5 or 1.');
        dates.add(date);
      }
      const before = await calendar(client, ay.id);
      const published = await publishedOverrides(client,ay.id);
      if (published.some((p) => !overrides.some((o) => o.date===p.date && o.weight===p.weight && o.title===p.title))) fail('failed-precondition','Published calendar dates are locked. Cancel the calendar entry before changing its working-day effect.');
      await client.query(`insert into working_calendars(academic_year_id,organization_id,branch_id,working_weekdays,configured_by)
        values($1,$2,$3,$4,$5) on conflict(academic_year_id) do update set working_weekdays=excluded.working_weekdays,configured_by=excluded.configured_by,updated_at=now()`, [ay.id, ay.organization_id, ay.branch_id, days, caller.id]);
      await client.query('delete from working_calendar_overrides where academic_year_id=$1 and not(date=any($2::date[]))', [ay.id,published.map((p)=>p.date)]);
      for (const o of overrides.filter((o)=>!published.some((p)=>p.date===o.date))) await client.query('insert into working_calendar_overrides(academic_year_id,date,weight,title) values($1,$2,$3,$4)', [ay.id, o.date, o.weight, o.title.trim()]);
      const after = await calendar(client, ay.id);
      await client.query('insert into working_calendar_history(academic_year_id,actor_id,before_state,after_state) values($1,$2,$3::jsonb,$4::jsonb)', [ay.id, caller.id, JSON.stringify(before), JSON.stringify(after)]);
      await client.query('commit'); return after;
    } catch (e) { await client.query('rollback'); throw e; }
  }
  const mapRecord = (r) => ({id: r.id, studentId: r.student_id, classId: r.class_id, academicYearId: r.academic_year_id, date: String(r.date), periodNumber: r.period_number ?? null, status: r.status, version: r.version});
  async function write(client, caller, input, period = false, correction = false, ownsTransaction = true) {
    scope(caller, caller, [...managers, 'teacher']);
    const table = period ? 'period_attendance' : 'attendance';
    if (ownsTransaction) await client.query('begin');
    try {
      let existing;
      if (correction) {
        existing = (await client.query(`select *, date::text as date from ${table} where id=$1::uuid`, [input.id])).rows[0];
        if (!existing) fail('not-found', 'Attendance record not found.');
      }
      const c = await schoolClass(client, existing?.class_id ?? input.classId);
      const ay = await year(client, c.academic_year_id, true);
      if (correction) existing = (await client.query(`select *,date::text as date from ${table} where id=$1::uuid for update`, [input.id])).rows[0];
      const date = dateOnly(existing?.date ?? input.date);
      const periodNumber = period ? (existing?.period_number ?? input.periodNumber) : null;
      if (period && (!Number.isInteger(periodNumber) || periodNumber < 1 || periodNumber > 30)) fail('invalid-argument', 'A valid period number is required.');
      await assignment(client, caller, c, date, periodNumber);
      within(date, ay);
      if (date > today()) fail('invalid-argument', 'Attendance cannot be recorded in the future.');
      if (ay.attendance_mode !== (period ? 'per_period' : 'per_day')) fail('failed-precondition', 'Attendance operation does not match this academic year mode.');
      if (!['present', 'absent', 'leave'].includes(input.status)) fail('invalid-argument', 'Attendance status must be present, absent or leave.');
      if (correction && (typeof input.reason !== 'string' || !input.reason.trim())) fail('invalid-argument', 'A non-empty correction reason is required.');
      if (correction && (!Number.isInteger(input.expectedVersion) || input.expectedVersion !== existing.version)) fail('already-exists', 'Attendance changed. Reload before submitting this correction.');
      const config = await calendar(client, ay.id);
      if (!config.configured) fail('failed-precondition', 'Working calendar not configured.');
      if (!correction && weight(config, date) === 0) fail('failed-precondition', 'This date is not a working day.');
      if (period) {
        const scheduled = await client.query('select 1 from attendance_actual_periods where class_id=$1 and date=$2 and period_number=$3', [c.id, date, periodNumber]);
        if (!scheduled.rowCount) fail('failed-precondition', 'This period has not been confirmed as having run by the Principal.');
      }
      if (!correction) {
        const st = (await client.query('select * from students where id=$1::uuid', [input.studentId])).rows[0];
        if (!st || st.class_id !== c.id || st.branch_id !== c.branch_id || st.organization_id !== c.organization_id) fail('permission-denied', 'Student is not enrolled in this class and branch.');
        if (String(st.status).toLowerCase() !== 'active') fail('failed-precondition', 'Student is not actively enrolled.');
        // Lock the natural key even when the row does not exist: retries cannot create duplicates.
        await client.query('select pg_advisory_xact_lock(hashtextextended($1, 0))', [`${table}:${st.id}:${date}:${periodNumber}`]);
        existing = (await client.query(`select *,date::text as date from ${table} where student_id=$1 and date=$2${period ? ' and class_id=$3 and period_number=$4' : ''} for update`, period ? [st.id, date, c.id, periodNumber] : [st.id, date])).rows[0];
        if (existing) {
          if (existing.class_id !== c.id || existing.status !== input.status) fail('already-exists', 'Attendance already exists. Use a correction with a reason.');
        } else {
          const values = [c.organization_id, c.branch_id, ay.id, st.id, c.id, date, input.status, caller.id];
          if (period) values.push(periodNumber);
          existing = (await client.query(`insert into ${table}(organization_id,branch_id,academic_year_id,student_id,class_id,date,status,recorded_by${period ? ',period_number,teacher_id' : ''}) values($1,$2,$3,$4,$5,$6,$7,$8${period ? ',$9,$8' : ''}) returning *,date::text as date`, values)).rows[0];
        }
      } else if (existing.status !== input.status) {
        await client.query("select set_config('vidya.attendance_actor',$1,true),set_config('vidya.attendance_reason',$2,true)", [caller.id, input.reason.trim()]);
        existing = (await client.query(`update ${table} set status=$2 where id=$1 returning *,date::text as date`, [existing.id, input.status])).rows[0];
      }
      if (ownsTransaction) await client.query('commit'); return {record: mapRecord(existing)};
    } catch (e) { if (ownsTransaction) await client.query('rollback'); throw e; }
  }
  async function studentReport(client, caller, studentId, academicYearId, asOf = today()) {
    const st = (await client.query('select * from students where id=$1::uuid', [studentId])).rows[0];
    if (!st) fail('not-found', 'Student not found.');
    scope(caller, st, [...managers, 'accountant', 'parent', 'teacher']);
    if (role(caller) === 'parent' && st.parent_id !== caller.id) fail('permission-denied', 'You can only view your own child.');
    const ay = await year(client, academicYearId);
    scope(caller, ay, [...managers, 'accountant', 'parent', 'teacher']);
    if (role(caller) === 'teacher') {
      const c = await schoolClass(client, st.class_id);
      if (c.class_teacher_id !== caller.id) fail('permission-denied', 'Student attendance summaries require class-teacher assignment.');
    }
    const config = await calendar(client, ay.id);
    const table = ay.attendance_mode === 'per_period' ? 'period_attendance' : 'attendance';
    const records = (await client.query(`select *,date::text as date from ${table} where student_id=$1 and academic_year_id=$2 order by ${table}.date`, [st.id, ay.id])).rows;
    const corrections = (await client.query(`select ac.id,ac.corrected_at as "correctedAt",ac.reason,u.name as "actorName",ac.before_state as "before",ac.after_state as "after"
      from attendance_corrections ac join users u on u.id=ac.actor_id
      where ac.academic_year_id=$1 and ac.before_state->>'student_id'=$2 order by ac.corrected_at`, [ay.id, st.id])).rows;
    let denominator = 0; let present = 0; let unmarked = 0;
    const end = [dateOnly(asOf), today(), ay.ends].sort()[0];
    let unavailable = !config.configured ? 'Working calendar not configured' : !['per_day','per_period'].includes(ay.attendance_mode) ? 'Attendance mode not configured' : null;
    let periodDays = [];
    if (!unavailable && ay.attendance_mode === 'per_period') {
      const c = await schoolClass(client, st.class_id);
      if (c.academic_year_id !== ay.id) unavailable = 'Historical class enrollment must be resolved before calculating period attendance.';
      else periodDays = (await client.query(`select d.date::text as date,coalesce(array_agg(p.period_number) filter(where p.period_number is not null),'{}') as periods
        from attendance_period_days d left join attendance_actual_periods p on p.class_id=d.class_id and p.date=d.date
        where d.class_id=$1 and d.academic_year_id=$2 group by d.date`, [c.id,ay.id])).rows;
    }
    if (!unavailable) {
      for (let d = new Date(ay.starts); d.toISOString().slice(0, 10) <= end; d.setUTCDate(d.getUTCDate() + 1)) {
        const date = d.toISOString().slice(0, 10); const w = weight(config, date);
        if (!w) continue;
        if (ay.attendance_mode === 'per_period') {
          const day = periodDays.find((p) => p.date === date);
          if (!day) {unavailable = `Periods not confirmed for ${date}.`; break;}
          // A confirmed empty selection is a cancelled teaching day, never an absence.
          if (!day.periods.length) continue;
          denominator += w;
          for (const n of day.periods) {
            const record = records.find((r) => r.date === date && r.period_number === n);
            if (record?.status === 'present') present += w / day.periods.length;
            if (!record) unmarked += w / day.periods.length;
          }
          continue;
        }
        denominator += w;
        const record = records.find((r) => r.date === date);
        if (record?.status === 'present') present += w;
        if (!record) unmarked += w;
      }
    }
    return {academicYearId: ay.id, studentId: st.id, mode: ay.attendance_mode, asOf: end, records: records.map(mapRecord), corrections,
      summary: {unavailable, workingDays: unavailable ? null : denominator, presentDays: unavailable ? null : present, unmarkedDays: unavailable ? null : unmarked, percentage: unavailable || !denominator ? null : Math.round(present / denominator * 10000) / 100}};
  }
  return {scope, year, calendar, saveCalendar, periodSelection, savePeriods, schoolClass, assignment, write, studentReport, dateOnly, today, weekday, weight};
}
module.exports = {createAttendanceService};
