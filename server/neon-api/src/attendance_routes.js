const {verifyAccessToken} = require('./auth');
const {loadCallerContext} = require('./caller_context');
const {withClient} = require('./db');
const {ApiError} = require('./errors');
const {createAttendanceService} = require('../../../functions/attendance');
const {branchSchedule,slotsOn,scheduledSlots} = require('../../../functions/timetable');
const service = createAttendanceService(ApiError);

function attendanceRoutes(app) {
  const route = (method, path, action) => app[method](path, verifyAccessToken, async (req, res, next) => {
    try {
      res.json(await withClient(async (client) => {
        const caller = await loadCallerContext(client, req.auth);
        if (!caller) throw new ApiError('permission-denied', 'Active school user required.');
        return action(client, caller, req);
      }));
    } catch (e) { next(e); }
  });
  route('get', '/api/attendance/years/:yearId/calendar', async (client, caller, req) => {
    const ay = await service.year(client, req.params.yearId);
    service.scope(caller, ay, ['principal', 'administrator', 'accountant', 'teacher']);
    return service.calendar(client, ay.id);
  });
  route('post', '/api/attendance/years/:yearId/calendar', (client, caller, req) =>
    service.saveCalendar(client, caller, {...req.body, academicYearId: req.params.yearId}));
  route('post', '/api/attendance/period-selection', (client, caller, req) => service.savePeriods(client, caller, req.body));
  route('post', '/api/attendance/records', (client, caller, req) => service.write(client, caller, req.body, req.body?.mode === 'per_period'));
  route('post', '/api/attendance/records/:id/correct', (client, caller, req) =>
    service.write(client, caller, {...req.body, id: req.params.id}, req.body?.mode === 'per_period', true));
  route('get', '/api/attendance/students/:studentId', (client, caller, req) =>
    service.studentReport(client, caller, req.params.studentId, req.query.academicYearId, req.query.asOf));
  route('get', '/api/attendance/workspace', async (client, caller, req) => {
    service.scope(caller, caller, ['principal', 'administrator', 'teacher']);
    const years = (await client.query(`select id,name,start_date::text as "startDate",end_date::text as "endDate",is_active as "isActive",attendance_mode as "attendanceMode"
      from academic_years where branch_id=$1 and organization_id=$2 order by start_date desc`, [caller.branch_id, caller.organization_id])).rows;
    const yearId = req.query.academicYearId ?? years.find((y) => y.isActive)?.id ?? years[0]?.id;
    if (!yearId) return {years, classes: [], students: [], records: [], periods: [], calendar: null};
    const ay = await service.year(client, yearId);
    service.scope(caller, ay, ['principal', 'administrator', 'teacher']);
    const date = service.dateOnly(req.query.date ?? service.today());
    let classes = (await client.query(`select c.id,c.grade,c.section,c.class_teacher_id as "classTeacherId" from classes c where c.academic_year_id=$1 and c.branch_id=$2 order by grade,section`, [ay.id,caller.branch_id])).rows;
    if (caller.role === 'teacher') {
      const schedule = await branchSchedule(client,caller.branch_id);
      const actual = (await client.query('select distinct class_id from attendance_actual_periods where date=$1 and teacher_id=$2', [date,caller.id])).rows;
      classes = classes.filter((c) => c.classTeacherId === caller.id || actual.some((p) => p.class_id === c.id) || slotsOn(schedule.versions,schedule.slots,c.id,date).some((p) => p.teacherId === caller.id));
    }
    const config = await service.calendar(client, ay.id);
    const base = {years, classes, academicYearId: ay.id, mode: ay.attendance_mode, date, calendar: config, students: [], records: [], periods: []};
    if (!req.query.classId) return base;
    const c = await service.schoolClass(client, req.query.classId);
    service.scope(caller, c, ['principal', 'administrator', 'teacher']);
    if (c.academic_year_id !== ay.id) throw new ApiError('permission-denied', 'Class belongs to another academic year.');
    if (caller.role === 'teacher' && !classes.some((item) => item.id === c.id)) throw new ApiError('permission-denied', 'No assignment for this class.');
    const selection = await service.periodSelection(client,c,date);
    const candidates = caller.role === 'principal' ? await scheduledSlots(client,c,date) : [];
    const periods = selection.periods.filter((p) => caller.role !== 'teacher' || p.teacherId === caller.id);
    const periodState = {periods, periodSelection: {...selection, periods}, periodCandidates: candidates};
    const period = ay.attendance_mode === 'per_period';
    if (period && (!req.query.periodNumber || !selection.configured)) return {...base, ...periodState};
    const periodNumber = period ? Number(req.query.periodNumber) : null;
    if (period && !periods.some((p) => p.periodNumber === periodNumber)) throw new ApiError('permission-denied', 'Period is not confirmed or not assigned to you.');
    await service.assignment(client, caller, c, date, periodNumber);
    const students = (await client.query(`select id,name,admission_number as "admissionNumber" from students where class_id=$1 and branch_id=$2 and lower(status)='active' order by name,id`, [c.id, caller.branch_id])).rows;
    const table = period ? 'period_attendance' : 'attendance';
    const records = (await client.query(`select id,student_id as "studentId",status,version from ${table} where class_id=$1 and academic_year_id=$2 and date=$3${period ? ' and period_number=$4' : ''}`, period ? [c.id, ay.id, date, periodNumber] : [c.id, ay.id, date])).rows;
    return {...base, ...periodState, students, records};
  });
}
module.exports = {attendanceRoutes};
