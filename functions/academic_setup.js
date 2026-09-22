async function attendanceConfiguration(client, academicYearId) {
  const result = await client.query(`
    select ay.id as "academicYearId", ay.branch_id as "branchId", ay.attendance_mode as "attendanceMode",
      (select count(*)::int from attendance a join classes c on c.id = a.class_id
        where c.academic_year_id = ay.id) as "dailyAttendanceCount",
      (select count(*)::int from period_attendance a join classes c on c.id = a.class_id
        where c.academic_year_id = ay.id) as "periodAttendanceCount"
    from academic_years ay where ay.id = $1::uuid
  `, [academicYearId]);
  const row = result.rows[0];
  if (!row) return null;
  const hasAttendanceData = row.dailyAttendanceCount > 0 || row.periodAttendanceCount > 0;
  return {...row, hasAttendanceData, canChange: !hasAttendanceData};
}

async function saveSubjectConfiguration(client, caller, input, {principalForBranch, HttpsError}) {
  const fail = (message) => { throw new HttpsError('invalid-argument', message); };
  if (!input.academicYearId || !input.syllabusId) fail('Academic year and syllabus board are required.');
  const desired = input.classSubjectsByClass;
  if (!desired || typeof desired !== 'object' || Array.isArray(desired)) fail('Class subject lists are required.');
  await client.query('begin');
  try {
    const {rows: [year]} = await client.query('select id, branch_id, organization_id from academic_years where id = $1::uuid for update', [input.academicYearId]);
    if (!year) throw new HttpsError('not-found', 'Academic year not found.');
    principalForBranch(caller, year.branch_id);
    const board = await client.query('select id from syllabus_boards where id = $1::uuid and is_active = true', [input.syllabusId]);
    if (!board.rows.length) fail('Select an available syllabus board.');
    const {rows: classes} = await client.query('select id from classes where academic_year_id = $1::uuid and branch_id = $2::uuid order by id for update', [year.id, year.branch_id]);
    const ids = new Set(classes.map(c => c.id));
    if (!ids.size) fail('Create classes before saving subjects.');
    if (Object.keys(desired).some(id => !ids.has(id))) fail('A supplied class does not belong to this academic year.');
    const normalized = new Map();
    for (const c of classes) {
      const names = desired[c.id];
      if (!Array.isArray(names) || !names.length || names.length > 100) fail('Each class needs between 1 and 100 subjects.');
      const unique = new Map();
      for (const name of names) {
        if (typeof name !== 'string' || !name.trim() || name.length > 150) fail('Subject names must contain 1 to 150 characters.');
        const clean = name.trim().replace(/\s+/g, ' ');
        unique.set(clean.toLowerCase(), clean);
      }
      normalized.set(c.id, unique);
    }
    await client.query(`insert into school_syllabus_config (organization_id, branch_id, academic_year_id, syllabus_id)
      values ($1, $2, $3, $4) on conflict (branch_id, academic_year_id)
      do update set syllabus_id = excluded.syllabus_id`, [year.organization_id, year.branch_id, year.id, input.syllabusId]);
    const names = [...new Set([...normalized.values()].flatMap(m => [...m.values()]))];
    for (const name of names) {
      await client.query(`insert into subjects (organization_id, branch_id, name, is_active) values ($1, $2, $3, true)
        on conflict (branch_id, name) do update set is_active = true`, [year.organization_id, year.branch_id, name]);
      // Preserve the existing subject-configuration catalog behavior for language selection.
      await client.query(`insert into language_options (organization_id, branch_id, name, is_active, display_order)
        values ($1, $2, $3, true, 0) on conflict (branch_id, name) do update set is_active = true`, [year.organization_id, year.branch_id, name]);
    }
    const summary = {savedClassCount: classes.length, insertedSubjectCount: 0, updatedSubjectCount: 0, removedSubjectCount: 0, reactivatedSubjectCount: 0};
    for (const c of classes) {
      const {rows: existing} = await client.query('select id, subject_name, is_active from class_subjects where class_id = $1::uuid order by id for update', [c.id]);
      const wanted = normalized.get(c.id);
      const used = new Set();
      for (const [key, name] of wanted) {
        const match = existing.find(s => s.subject_name.toLowerCase() === key);
        if (match) {
          used.add(match.id);
          if (!match.is_active || match.subject_name !== name) {
            await client.query('update class_subjects set subject_name = $2, is_active = true where id = $1::uuid', [match.id, name]);
            if (!match.is_active) summary.reactivatedSubjectCount++;
            else summary.updatedSubjectCount++;
          }
        } else {
          await client.query(`insert into class_subjects (organization_id, branch_id, class_id, subject_name, is_active)
            values ($1, $2, $3, $4, true)`, [year.organization_id, year.branch_id, c.id, name]);
          summary.insertedSubjectCount++;
        }
      }
      for (const subject of existing) {
        if (!used.has(subject.id) && subject.is_active) {
          await client.query('update class_subjects set is_active = false where id = $1::uuid', [subject.id]);
          summary.removedSubjectCount++;
        }
      }
    }
    await client.query('commit');
    return summary;
  } catch (error) {
    await client.query('rollback');
    throw error;
  }
}

module.exports = {attendanceConfiguration, saveSubjectConfiguration};
