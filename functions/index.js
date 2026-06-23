const admin = require('firebase-admin');
const { logger } = require('firebase-functions');
const { defineSecret } = require('firebase-functions/params');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { Pool } = require('pg');

const DATABASE_URL = defineSecret('DATA_CONNECT_DATABASE_URL');
const REGION = 'us-east4';
const TIME_ZONE = 'Asia/Kolkata';
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const EMPTY_UUID = '00000000-0000-0000-0000-000000000000';

admin.initializeApp();

let pool;

function getPool() {
  if (!pool) {
    const connectionString =
        process.env.DATA_CONNECT_DATABASE_URL ||
        process.env.DATABASE_URL ||
        DATABASE_URL.value();
    if (!connectionString) {
      throw new Error(
          'Missing DATA_CONNECT_DATABASE_URL secret or DATABASE_URL environment variable.',
      );
    }

    pool = new Pool({
      connectionString,
      max: 6,
      ssl: connectionString.includes('localhost')
          ? false
          : { rejectUnauthorized: false },
    });
  }

  return pool;
}

async function withClient(action) {
  const client = await getPool().connect();
  try {
    return await action(client);
  } finally {
    client.release();
  }
}

function isoDateInTimeZone(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(
      parts
          .filter((part) => part.type !== 'literal')
          .map((part) => [part.type, part.value]),
  );
  return `${values.year}-${values.month}-${values.day}`;
}

function parseIsoDate(value) {
  return new Date(`${value}T00:00:00Z`);
}

function dateOnlyString(value) {
  if (value instanceof Date) {
    return value.toISOString().split('T')[0];
  }
  return String(value).split('T')[0];
}

function addDays(value, days) {
  const next = new Date(value.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function differenceInDays(left, right) {
  return Math.round((left.getTime() - right.getTime()) / DAY_IN_MS);
}

function chunk(values, size) {
  const result = [];
  for (let index = 0; index < values.length; index += size) {
    result.push(values.slice(index, index + size));
  }
  return result;
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: TIME_ZONE,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function buildMessageData({
  type,
  classId,
  studentId,
  clickAction,
  metadata,
}) {
  return {
    type: type ?? 'general',
    classId: classId ?? '',
    studentId: studentId ?? '',
    clickAction: clickAction ?? '',
    metadata: metadata ?? '',
  };
}

function normalizeUserIds(userIds) {
  return [
    ...new Set(
        (Array.isArray(userIds) ? userIds : [])
            .map((value) => String(value).trim())
            .filter(Boolean),
    ),
  ];
}

async function loadCallerContext(client, authContext) {
  const firebaseUid = typeof authContext === 'string' ?
    String(authContext).trim() :
    String(authContext?.uid ?? '').trim();
  const verifiedPhone = typeof authContext === 'object' ?
    String(authContext?.token?.phone_number ?? '').trim() :
    '';

  if (firebaseUid) {
    const uidResult = await client.query(
        `
          select id, role, branch_id, organization_id
          from users
          where firebase_uid = $1
          limit 1
        `,
        [firebaseUid],
    );
    if (uidResult.rows[0]) {
      return uidResult.rows[0];
    }
  }

  if (verifiedPhone) {
    const phoneResult = await client.query(
        `
          select id, role, branch_id, organization_id
          from users
          where phone = $1
          limit 1
        `,
        [verifiedPhone],
    );
    if (phoneResult.rows[0]) {
      return phoneResult.rows[0];
    }
  }

  return null;
}

function normalizeRole(value) {
  return String(value ?? '').trim().toLowerCase();
}

function isPlatformRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'admin' ||
    normalized === 'platform_admin' ||
    normalized === 'super_admin';
}

function normalizeAttendanceMode(value) {
  const mode = String(value ?? '').trim().toLowerCase();
  return mode === 'per_day' || mode === 'per_period' ? mode : null;
}

function normalizeSubjectLabel(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

function normalizeSubjectKey(value) {
  return normalizeSubjectLabel(value).toLowerCase();
}

function normalizeSubjectList(values) {
  const subjects = [];
  const seen = new Set();
  for (const value of Array.isArray(values) ? values : []) {
    const label = normalizeSubjectLabel(value);
    const key = normalizeSubjectKey(label);
    if (!key || seen.has(key)) {
      continue;
    }
    seen.add(key);
    subjects.push(label);
  }
  return subjects;
}

const LANGUAGE_BOARD_IDS = {
  cbse: '10000000-0000-0000-0000-000000000001',
  icse: '10000000-0000-0000-0000-000000000002',
  igcse: '10000000-0000-0000-0000-000000000003',
  'karnataka-state': '10000000-0000-0000-0000-000000000004',
};

function resolveLanguageBoardKey(syllabusId) {
  switch (String(syllabusId ?? '').trim()) {
    case LANGUAGE_BOARD_IDS.icse:
      return 'icse';
    case LANGUAGE_BOARD_IDS.igcse:
      return 'igcse';
    case LANGUAGE_BOARD_IDS['karnataka-state']:
      return 'karnataka-state';
    case LANGUAGE_BOARD_IDS.cbse:
    default:
      return 'cbse';
  }
}

function getBoardLanguagePolicy(boardKey, grade) {
  const numericGrade = Number(grade ?? 0);
  const resolvedBoardKey = boardKey || 'cbse';
  return {
    boardKey: resolvedBoardKey,
    studentChoiceEnabled: numericGrade >= 5,
    firstLanguageRequired: true,
    secondLanguageRequired: resolvedBoardKey !== 'igcse',
    thirdLanguageEnabled:
      resolvedBoardKey !== 'igcse' && numericGrade >= 5,
    thirdLanguageRequired: false,
  };
}

function getEnabledLanguageSlots(policy) {
  return [
    'first',
    'second',
    ...(policy.thirdLanguageEnabled ? ['third'] : []),
  ];
}

function normalizeCalendarLabel(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

function normalizeCalendarKey(value) {
  return normalizeCalendarLabel(value).toLowerCase();
}

function normalizeCalendarType(value) {
  const type = normalizeCalendarKey(value);
  return ['holiday', 'event', 'activity'].includes(type) ? type : null;
}

function normalizeCalendarApplicableTo(value) {
  const applicableTo = normalizeCalendarKey(value);
  return ['all', 'grade', 'class'].includes(applicableTo) ? applicableTo : null;
}

function parseOptionalInteger(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : null;
}

function validateIsoDate(value, fieldName) {
  const normalized = dateOnlyString(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    throw new HttpsError(
        'invalid-argument',
        `${fieldName} must be a valid YYYY-MM-DD date.`,
    );
  }
  return normalized;
}

function calendarScopeLabel(applicableTo, grade, classLabel) {
  if (applicableTo === 'class' && classLabel) {
    return classLabel;
  }
  if (applicableTo === 'grade' && grade !== null && grade !== undefined) {
    return `Grade ${grade}`;
  }
  return 'All School';
}

function mapSchoolCalendarRow(row) {
  const applicableTo = normalizeCalendarApplicableTo(row.applicable_to) ?? 'all';
  const type = normalizeCalendarType(row.type) ?? 'event';
  return {
    id: String(row.id),
    title: row.title,
    description: row.description ?? null,
    date: dateOnlyString(row.date),
    type,
    applicableTo,
    classId: row.class_id ?? null,
    grade: row.grade === null || row.grade === undefined ? null : Number(row.grade),
    classLabel: applicableTo === 'class' ? row.scope_label ?? null : null,
    scopeLabel: row.scope_label ?? calendarScopeLabel(applicableTo, row.grade ?? null, null),
    sourceTable: row.source_table,
  };
}

async function ensureSchoolCalendarSchema(client) {
  await client.query(
      `
        alter table events
        add column if not exists event_type varchar(24) not null default 'event'
      `,
  );
  await client.query(
      `
        alter table events
        add column if not exists applicable_to varchar(24) not null default 'all'
      `,
  );
  await client.query(
      `
        alter table events
        add column if not exists class_id uuid
      `,
  );
  await client.query(
      `
        alter table events
        add column if not exists grade integer
      `,
  );
  await client.query(
      `
        alter table events
        add column if not exists created_by uuid
      `,
  );
  await client.query(
      `
        alter table holidays
        add column if not exists applicable_to varchar(24) not null default 'all'
      `,
  );
  await client.query(
      `
        alter table holidays
        add column if not exists class_id uuid
      `,
  );
  await client.query(
      `
        alter table holidays
        add column if not exists grade integer
      `,
  );
  await client.query(
      `
        alter table holidays
        add column if not exists created_by uuid
      `,
  );
  await client.query(
      `
        create index if not exists events_branch_date_scope_idx
        on events (branch_id, event_date, applicable_to)
      `,
  );
  await client.query(
      `
        create index if not exists holidays_branch_date_scope_idx
        on holidays (branch_id, date, applicable_to)
      `,
  );
}

async function ensureUserAccessSchema(client) {
  await client.query(
      `
        alter table users
        add column if not exists requires_password_setup boolean
        not null default false
      `,
  );
  await client.query(
      `
        alter table users
        add column if not exists password_setup_requested_at timestamptz
      `,
  );
  await client.query(
      `
        alter table users
        add column if not exists password_setup_completed_at timestamptz
      `,
  );
}

async function ensureStudentSubjectSchema(client) {
  await client.query(`create extension if not exists pgcrypto`);
  await client.query(
      `
        create table if not exists student_subject_selections (
          id uuid primary key default gen_random_uuid(),
          student_id uuid not null references students(id) on delete cascade,
          class_subject_id uuid not null references class_subjects(id) on delete cascade,
          created_by uuid references users(id),
          created_at timestamptz not null default now(),
          updated_at timestamptz not null default now(),
          unique(student_id, class_subject_id)
        )
      `,
  );
  await client.query(
      `
        alter table student_subject_selections
        add column if not exists created_by uuid
      `,
  );
  await client.query(
      `
        alter table student_subject_selections
        add column if not exists created_at timestamptz
        not null default now()
      `,
  );
  await client.query(
      `
        alter table student_subject_selections
        add column if not exists updated_at timestamptz
        not null default now()
      `,
  );
  await client.query(
      `
        create index if not exists student_subject_selections_student_idx
        on student_subject_selections (student_id)
      `,
  );
  await client.query(
      `
        create index if not exists student_subject_selections_class_subject_idx
        on student_subject_selections (class_subject_id)
      `,
  );
}

async function assertSchoolCalendarPermission(client, firebaseUid, branchId) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const role = String(caller.role ?? '').toLowerCase();
  const allowedRoles = new Set([
    'principal',
    'administrator',
    'admin',
    'platform_admin',
  ]);
  if (!allowedRoles.has(role)) {
    throw new HttpsError(
        'permission-denied',
        'Only principal and administrator roles can manage the school calendar.',
    );
  }

  if (
    role !== 'admin' &&
    role !== 'platform_admin' &&
    caller.branch_id &&
    caller.branch_id !== branchId
  ) {
    throw new HttpsError(
        'permission-denied',
        'This school calendar belongs to another branch.',
    );
  }

  return caller;
}

async function assertParentSchoolCalendarPermission(client, firebaseUid, branchId) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const role = String(caller.role ?? '').toLowerCase();
  if (role !== 'parent') {
    throw new HttpsError(
        'permission-denied',
        'Only parents can load the parent school calendar feed.',
    );
  }

  const linkedStudents = await client.query(
      `
        select distinct
          c.id as class_id,
          c.grade
        from students s
        join classes c
          on c.id = s.class_id
        where s.parent_id = $1::uuid
          and c.branch_id = $2::uuid
          and coalesce(s.status, 'active') = 'active'
      `,
      [caller.id, branchId],
  );

  if (!linkedStudents.rowCount) {
    throw new HttpsError(
        'permission-denied',
        'No active student linked to this branch for the signed-in parent.',
    );
  }

  return {
    caller,
    linkedStudents: linkedStudents.rows,
  };
}

async function querySchoolCalendarEntries(
    client,
    {branchId, startDate, endDate, allowedGrades = null, allowedClassIds = null},
) {
  const params = [branchId, startDate, endDate];
  let visibilityFilter = '';

  if (Array.isArray(allowedGrades) && Array.isArray(allowedClassIds)) {
    params.push(allowedGrades.length ? allowedGrades : [-1]);
    const gradeParam = params.length;
    params.push(allowedClassIds.length ? allowedClassIds : [EMPTY_UUID]);
    const classParam = params.length;
    visibilityFilter = `
      and (
        coalesce(target.applicable_to, 'all') = 'all'
        or (
          coalesce(target.applicable_to, 'all') = 'grade'
          and target.grade = any($${gradeParam}::int[])
        )
        or (
          coalesce(target.applicable_to, 'all') = 'class'
          and coalesce(target.class_id::text, '') = any($${classParam}::text[])
        )
      )
    `;
  }

  const result = await client.query(
      `
        select *
        from (
          select
            h.id::text as id,
            h.title,
            h.description,
            h.date::text as date,
            'holiday'::text as type,
            coalesce(h.applicable_to, 'all') as applicable_to,
            h.class_id::text as class_id,
            h.grade,
            case
              when coalesce(h.applicable_to, 'all') = 'class' and hc.id is not null then concat('Grade ', hc.grade, '-', hc.section)
              when coalesce(h.applicable_to, 'all') = 'grade' and h.grade is not null then concat('Grade ', h.grade)
              else 'All School'
            end as scope_label,
            'holidays'::text as source_table
          from holidays h
          left join classes hc
            on hc.id = h.class_id
          where h.branch_id = $1::uuid
            and h.date between $2::date and $3::date

          union all

          select
            e.id::text as id,
            e.title,
            e.description,
            e.event_date::text as date,
            coalesce(e.event_type, 'event') as type,
            coalesce(e.applicable_to, 'all') as applicable_to,
            e.class_id::text as class_id,
            e.grade,
            case
              when coalesce(e.applicable_to, 'all') = 'class' and ec.id is not null then concat('Grade ', ec.grade, '-', ec.section)
              when coalesce(e.applicable_to, 'all') = 'grade' and e.grade is not null then concat('Grade ', e.grade)
              else 'All School'
            end as scope_label,
            'events'::text as source_table
          from events e
          left join classes ec
            on ec.id = e.class_id
          where e.branch_id = $1::uuid
            and e.event_date between $2::date and $3::date
        ) target
        where 1 = 1
        ${visibilityFilter}
        order by target.date asc, target.title asc
      `,
      params,
  );

  return result.rows.map(mapSchoolCalendarRow);
}

async function resolveCalendarAudienceUserIds(
    client,
    {branchId, applicableTo, grade, classId},
) {
  const params = [branchId];
  let extraWhere = '';
  if (applicableTo === 'grade') {
    params.push(grade);
    extraWhere = `and c.grade = $${params.length}`;
  }
  if (applicableTo === 'class') {
    params.push(classId);
    extraWhere = `and c.id = $${params.length}::uuid`;
  }

  const result = await client.query(
      `
        select distinct s.parent_id as user_id
        from students s
        join classes c
          on c.id = s.class_id
        where c.branch_id = $1::uuid
          and s.parent_id is not null
          and coalesce(s.status, 'active') = 'active'
          ${extraWhere}
      `,
      params,
  );

  return result.rows
      .map((row) => row.user_id)
      .filter(Boolean);
}

async function assertAttendanceModePermission(client, firebaseUid, academicYearId) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const yearResult = await client.query(
      `
        select id, branch_id, organization_id, attendance_mode
        from academic_years
        where id = $1::uuid
        limit 1
      `,
      [academicYearId],
  );
  const academicYear = yearResult.rows[0];
  if (!academicYear) {
    throw new HttpsError(
        'not-found',
        'Academic year not found.',
    );
  }

  const allowedRoles = new Set([
    'principal',
    'administrator',
    'admin',
    'platform_admin',
    'accountant',
  ]);
  const role = String(caller.role ?? '').toLowerCase();
  if (!allowedRoles.has(role)) {
    throw new HttpsError(
        'permission-denied',
        'Only principal, administrator, and accountant roles can manage attendance configuration.',
    );
  }

  if (
    role !== 'admin' &&
    role !== 'platform_admin' &&
    caller.branch_id &&
    caller.branch_id !== academicYear.branch_id
  ) {
    throw new HttpsError(
        'permission-denied',
        'This academic year belongs to another branch.',
    );
  }

  return {caller, academicYear};
}

async function assertSubjectConfigurationPermission(
    client,
    firebaseUid,
    academicYearId,
) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const allowedRoles = new Set([
    'principal',
    'administrator',
    'admin',
    'platform_admin',
    'accountant',
  ]);
  const role = String(caller.role ?? '').toLowerCase();
  if (!allowedRoles.has(role)) {
    throw new HttpsError(
        'permission-denied',
        'Only principal, administrator, and accountant roles can manage subject configuration.',
    );
  }

  const yearResult = await client.query(
      `
        select id, branch_id, organization_id
        from academic_years
        where id = $1::uuid
        limit 1
      `,
      [academicYearId],
  );
  const academicYear = yearResult.rows[0];
  if (!academicYear) {
    throw new HttpsError(
        'not-found',
        'Academic year not found.',
    );
  }

  if (
    role !== 'admin' &&
    role !== 'platform_admin' &&
    caller.branch_id &&
    caller.branch_id !== academicYear.branch_id
  ) {
    throw new HttpsError(
        'permission-denied',
        'This academic year belongs to another branch.',
    );
  }

  return {caller, academicYear};
}

async function assertPasswordSetupManagementPermission(
    client,
    firebaseUid,
    targetUserId,
) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const role = normalizeRole(caller.role);
  const allowedRoles = new Set([
    'principal',
    'administrator',
    'accountant',
    'admin',
    'platform_admin',
  ]);
  if (!allowedRoles.has(role)) {
    throw new HttpsError(
        'permission-denied',
        'Only principal, administrator, and accountant roles can manage staff login setup.',
    );
  }

  const targetResult = await client.query(
      `
        select id, branch_id, organization_id
        from users
        where id = $1::uuid
        limit 1
      `,
      [targetUserId],
  );
  const targetUser = targetResult.rows[0];
  if (!targetUser) {
    throw new HttpsError(
        'not-found',
        'Target user not found.',
    );
  }

  if (
    !isPlatformRole(role) &&
    caller.branch_id &&
    caller.branch_id !== targetUser.branch_id
  ) {
    throw new HttpsError(
        'permission-denied',
        'This user belongs to another branch.',
    );
  }

  return {caller, targetUser};
}

async function loadClassContext(client, classId) {
  const result = await client.query(
      `
        select
          c.id,
          c.grade,
          c.section,
          c.branch_id,
          c.organization_id,
          c.academic_year_id,
          c.class_teacher_id
        from classes c
        where c.id = $1::uuid
        limit 1
      `,
      [classId],
  );
  const schoolClass = result.rows[0];
  if (!schoolClass) {
    throw new HttpsError(
        'not-found',
        'Class not found.',
    );
  }
  return schoolClass;
}

async function assertStudentSubjectReadPermission(
    client,
    firebaseUid,
    classId,
) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const schoolClass = await loadClassContext(client, classId);
  const role = normalizeRole(caller.role);

  if (
    !isPlatformRole(role) &&
    caller.branch_id &&
    caller.branch_id !== schoolClass.branch_id
  ) {
    throw new HttpsError(
        'permission-denied',
        'This class belongs to another branch.',
    );
  }

  let hasReadAccess = isPlatformRole(role) || role === 'principal';
  if (!hasReadAccess && role === 'teacher') {
    hasReadAccess = schoolClass.class_teacher_id === caller.id;
    if (!hasReadAccess) {
      const subjectAccess = await client.query(
          `
            select 1
            from teacher_subjects
            where teacher_id = $1::uuid
              and class_id = $2::uuid
            limit 1
          `,
          [caller.id, classId],
      );
      hasReadAccess = subjectAccess.rowCount > 0;
    }
  }

  if (!hasReadAccess) {
    throw new HttpsError(
        'permission-denied',
        'Only the principal or assigned teachers can view student subject selections.',
    );
  }

  return {caller, schoolClass};
}

async function assertStudentSubjectWritePermission(
    client,
    firebaseUid,
    classId,
) {
  const {caller, schoolClass} = await assertStudentSubjectReadPermission(
      client,
      firebaseUid,
      classId,
  );
  const role = normalizeRole(caller.role);
  const canWrite = isPlatformRole(role) ||
    role === 'principal' ||
    (role === 'teacher' && schoolClass.class_teacher_id === caller.id);
  if (!canWrite) {
    throw new HttpsError(
        'permission-denied',
        'Only the class teacher or principal can update student subject selections.',
    );
  }
  return {caller, schoolClass};
}

async function assertParentStudentSubjectPermission(
    client,
    firebaseUid,
    classId,
    studentId,
) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  if (normalizeRole(caller.role) !== 'parent') {
    throw new HttpsError(
        'permission-denied',
        'Only parents can load the parent subject view.',
    );
  }

  const schoolClass = await loadClassContext(client, classId);
  const studentResult = await client.query(
      `
        select id
        from students
        where id = $1::uuid
          and class_id = $2::uuid
          and parent_id = $3::uuid
          and coalesce(status, 'active') = 'active'
        limit 1
      `,
      [studentId, classId, caller.id],
  );
  if (!studentResult.rowCount) {
    throw new HttpsError(
        'permission-denied',
        'The selected student is not linked to the signed-in parent.',
    );
  }

  return {caller, schoolClass};
}

function buildStudentSubjectConfigurationResponse(
    schoolClass,
    classSubjects,
    students,
    configuredSelectionsByStudent,
) {
  const allClassSubjectIds = classSubjects.map((subject) => subject.id);
  const allClassSubjectSignature = JSON.stringify(allClassSubjectIds);
  const configuredByStudent = configuredSelectionsByStudent ?? new Map();
  const responseStudents = students.map((student) => {
    const configuredClassSubjectIds =
      [...new Set(configuredByStudent.get(student.id) ?? allClassSubjectIds)];
    const usesCustomSubjects =
      JSON.stringify(configuredClassSubjectIds) !== allClassSubjectSignature;
    return {
      id: student.id,
      name: student.name,
      parentId: student.parent_id ?? null,
      admissionNumber: student.admission_number ?? '',
      usesCustomSubjects,
      configuredClassSubjectIds: usesCustomSubjects ?
        configuredClassSubjectIds :
        [],
      effectiveClassSubjectIds: usesCustomSubjects ?
        configuredClassSubjectIds :
        allClassSubjectIds,
    };
  });

  return {
    classId: schoolClass.id,
    classLabel: `Grade ${schoolClass.grade}-${String(
        schoolClass.section ?? '',
    ).toUpperCase()}`,
    academicYearId: schoolClass.academic_year_id,
    classSubjects: classSubjects.map((subject) => ({
      id: subject.id,
      subjectName: subject.subject_name,
      teacherId: subject.teacher_id ?? null,
    })),
    students: responseStudents,
    hasAnyCustomSelections: responseStudents.some(
        (student) => student.usesCustomSubjects,
    ),
  };
}

async function queryStudentSubjectConfiguration(
    client,
    classId,
    {studentIds} = {},
) {
  await ensureStudentSubjectSchema(client);

  const schoolClass = await loadClassContext(client, classId);
  const classSubjectsResult = await client.query(
      `
        select id, subject_name, teacher_id
        from class_subjects
        where class_id = $1::uuid
          and is_active = true
        order by subject_name asc
      `,
      [classId],
  );
  const classSubjects = classSubjectsResult.rows;

  const studentFilter = normalizeUserIds(studentIds);
  const studentParams = [classId];
  let studentIdFilterSql = '';
  if (studentFilter.length) {
    studentParams.push(studentFilter);
    studentIdFilterSql = `and s.id = any($${studentParams.length}::uuid[])`;
  }
  const studentsResult = await client.query(
      `
        select
          s.id,
          s.name,
          s.parent_id,
          s.admission_number
        from students s
        where s.class_id = $1::uuid
          and coalesce(s.status, 'active') = 'active'
          ${studentIdFilterSql}
        order by s.name asc
      `,
      studentParams,
  );
  const students = studentsResult.rows;

  const configuredSelectionsByStudent = new Map();
  if (students.length && classSubjects.length) {
    const [schoolSyllabusResult, gradeRuleResult, languageOptionsResult] =
      await Promise.all([
        client.query(
            `
              select syllabus_id
              from school_syllabus_config
              where branch_id = $1::uuid
                and academic_year_id = $2::uuid
              limit 1
            `,
            [schoolClass.branch_id, schoolClass.academic_year_id],
        ),
        client.query(
            `
              select id
              from grade_language_rules
              where branch_id = $1::uuid
                and grade = $2
              limit 1
            `,
            [schoolClass.branch_id, schoolClass.grade],
        ),
        client.query(
            `
              select id, name
              from language_options
              where branch_id = $1::uuid
                and is_active = true
              order by display_order asc, name asc
            `,
            [schoolClass.branch_id],
        ),
      ]);

    const boardKey = resolveLanguageBoardKey(
        schoolSyllabusResult.rows[0]?.syllabus_id,
    );
    const policy = getBoardLanguagePolicy(boardKey, schoolClass.grade);
    const ruleId = gradeRuleResult.rows[0]?.id ?? null;

    const ruleOptionsResult = ruleId ?
      await client.query(
          `
            select
              glro.language_slot,
              glro.is_default,
              lo.name as language_name
            from grade_language_rule_options glro
            join language_options lo
              on lo.id = glro.language_option_id
            where glro.grade_language_rule_id = $1::uuid
            order by glro.language_slot asc, glro.is_default desc, lo.name asc
          `,
          [ruleId],
      ) :
      {rows: []};

    const selectionRowsResult = await client.query(
        `
          select
            sls.student_id,
            sls.language_slot,
            sls.class_subject_id,
            lo.name as language_name
          from student_language_selections sls
          join language_options lo
            on lo.id = sls.language_option_id
          where sls.student_id = any($1::uuid[])
          order by sls.student_id asc, sls.language_slot asc
        `,
        [students.map((student) => student.id)],
    );

    const classSubjectIdsByName = new Map(
        classSubjects.map((subject) => [
          normalizeSubjectKey(subject.subject_name),
          subject.id,
        ]),
    );
    const configuredLanguageNames = new Set(
        languageOptionsResult.rows.map((row) => normalizeSubjectKey(row.name)),
    );
    const allLanguageSubjectIds = classSubjects
        .filter((subject) =>
          configuredLanguageNames.has(
              normalizeSubjectKey(subject.subject_name),
          ))
        .map((subject) => subject.id);
    const nonLanguageSubjectIds = classSubjects
        .filter((subject) =>
          !configuredLanguageNames.has(
              normalizeSubjectKey(subject.subject_name),
          ))
        .map((subject) => subject.id);

    const defaultLanguageNameBySlot = new Map();
    for (const slot of getEnabledLanguageSlots(policy)) {
      const slotOptions = ruleOptionsResult.rows.filter(
          (row) => String(row.language_slot).toLowerCase() === slot,
      );
      const defaultOption = slotOptions.find((row) => row.is_default) ??
        slotOptions[0];
      if (defaultOption?.language_name) {
        defaultLanguageNameBySlot.set(
            slot,
            normalizeSubjectKey(defaultOption.language_name),
        );
      }
    }

    const selectionsByStudent = new Map();
    for (const row of selectionRowsResult.rows) {
      const bucket = selectionsByStudent.get(row.student_id) ?? [];
      bucket.push(row);
      selectionsByStudent.set(row.student_id, bucket);
    }

    for (const student of students) {
      const rows = selectionsByStudent.get(student.id) ?? [];
      const rowsBySlot = new Map(
          rows.map((row) => [String(row.language_slot).toLowerCase(), row]),
      );
      const effectiveLanguageSubjectIds = [];

      for (const slot of getEnabledLanguageSlots(policy)) {
        const selection = rowsBySlot.get(slot);
        const selectedClassSubjectId =
          selection?.class_subject_id &&
          classSubjects.some((subject) => subject.id === selection.class_subject_id) ?
            selection.class_subject_id :
            classSubjectIdsByName.get(
                normalizeSubjectKey(selection?.language_name),
            ) ??
            null;

        if (selectedClassSubjectId) {
          effectiveLanguageSubjectIds.push(selectedClassSubjectId);
          continue;
        }

        const defaultLanguageName = defaultLanguageNameBySlot.get(slot);
        const defaultClassSubjectId = defaultLanguageName ?
          classSubjectIdsByName.get(defaultLanguageName) :
          null;
        if (defaultClassSubjectId && !policy.studentChoiceEnabled) {
          effectiveLanguageSubjectIds.push(defaultClassSubjectId);
        }
      }

      const allowedSubjectIds = new Set([
        ...nonLanguageSubjectIds,
        ...(effectiveLanguageSubjectIds.length ?
          effectiveLanguageSubjectIds :
          !policy.studentChoiceEnabled ?
            allLanguageSubjectIds :
            []),
      ]);
      const effectiveClassSubjectIds = classSubjects
          .map((subject) => subject.id)
          .filter((subjectId) => allowedSubjectIds.has(subjectId));
      configuredSelectionsByStudent.set(
          student.id,
          effectiveClassSubjectIds.length ?
            effectiveClassSubjectIds :
            classSubjects.map((subject) => subject.id),
      );
    }
  }

  return buildStudentSubjectConfigurationResponse(
      schoolClass,
      classSubjects,
      students,
      configuredSelectionsByStudent,
  );
}

async function saveStudentSubjectConfigurationTransaction(
    client,
    caller,
    schoolClass,
    payload,
) {
  await ensureStudentSubjectSchema(client);

  const rawEntries = Array.isArray(payload?.studentSubjects) ?
    payload.studentSubjects :
    [];
  if (!rawEntries.length) {
    throw new HttpsError(
        'invalid-argument',
        'studentSubjects is required.',
    );
  }

  const classSubjectsResult = await client.query(
      `
        select id, subject_name
        from class_subjects
        where class_id = $1::uuid
          and is_active = true
        order by subject_name asc
      `,
      [schoolClass.id],
  );
  const classSubjects = classSubjectsResult.rows;
  if (!classSubjects.length) {
    throw new HttpsError(
        'failed-precondition',
        'Configure class subjects before assigning student-specific subjects.',
    );
  }

  const studentsResult = await client.query(
      `
        select id
        from students
        where class_id = $1::uuid
          and coalesce(status, 'active') = 'active'
      `,
      [schoolClass.id],
  );
  const knownStudentIds = new Set(studentsResult.rows.map((row) => row.id));
  const knownClassSubjectIds = new Set(classSubjects.map((row) => row.id));
  const allClassSubjectIds = classSubjects.map((row) => row.id).sort();

  const desiredByStudent = new Map();
  const seenStudentIds = new Set();
  for (const rawEntry of rawEntries) {
    const studentId = String(rawEntry?.studentId ?? '').trim();
    if (!studentId || seenStudentIds.has(studentId)) {
      throw new HttpsError(
          'invalid-argument',
          'Each student can appear only once in the student subject save payload.',
      );
    }
    if (!knownStudentIds.has(studentId)) {
      throw new HttpsError(
          'invalid-argument',
          'Student subject configuration contains a student outside the selected class.',
      );
    }
    seenStudentIds.add(studentId);

    const dedupedIds = [
      ...new Set(
          (Array.isArray(rawEntry?.classSubjectIds) ? rawEntry.classSubjectIds : [])
              .map((value) => String(value ?? '').trim())
              .filter(Boolean),
      ),
    ];

    for (const classSubjectId of dedupedIds) {
      if (!knownClassSubjectIds.has(classSubjectId)) {
        throw new HttpsError(
            'invalid-argument',
            'Student subject configuration contains subjects outside the selected class.',
        );
      }
    }

    const normalizedSelection = [...dedupedIds].sort();
    desiredByStudent.set(studentId, normalizedSelection);
  }

  await client.query('begin');
  try {
    await client.query(
        `
          delete from student_subject_selections
          where student_id = any($1::uuid[])
            and class_subject_id in (
              select id
              from class_subjects
              where class_id = $2::uuid
            )
        `,
        [[...desiredByStudent.keys()], schoolClass.id],
    );

    for (const [studentId, selectedIds] of desiredByStudent.entries()) {
      const isDefaultSelection =
        selectedIds.length === allClassSubjectIds.length &&
        selectedIds.every((value, index) => value === allClassSubjectIds[index]);
      if (!selectedIds.length || isDefaultSelection) {
        continue;
      }

      for (const classSubjectId of selectedIds) {
        await client.query(
            `
              insert into student_subject_selections (
                student_id,
                class_subject_id,
                created_by,
                created_at,
                updated_at
              )
              values ($1::uuid, $2::uuid, $3::uuid, now(), now())
              on conflict (student_id, class_subject_id)
              do update set
                created_by = excluded.created_by,
                updated_at = now()
            `,
            [studentId, classSubjectId, caller.id],
        );
      }
    }

    await client.query('commit');
  } catch (error) {
    await client.query('rollback');
    throw error;
  }

  return queryStudentSubjectConfiguration(client, schoolClass.id);
}

async function getAcademicYearAttendanceCounts(client, academicYearId) {
  const result = await client.query(
      `
        select
          (
            select count(*)
            from attendance a
            join classes c
              on c.id = a.class_id
            where c.academic_year_id = $1::uuid
          ) as daily_count,
          (
            select count(*)
            from period_attendance p
            join classes c
              on c.id = p.class_id
            where c.academic_year_id = $1::uuid
          ) as period_count
      `,
      [academicYearId],
  );
  const row = result.rows[0] ?? {};
  const dailyAttendanceCount = Number(row.daily_count ?? 0);
  const periodAttendanceCount = Number(row.period_count ?? 0);
  return {
    dailyAttendanceCount,
    periodAttendanceCount,
    hasAttendanceData: dailyAttendanceCount > 0 || periodAttendanceCount > 0,
  };
}

function buildAttendanceModeStatus(academicYear, counts, overrideMode) {
  const attendanceMode = normalizeAttendanceMode(
      overrideMode ?? academicYear.attendance_mode,
  );
  const message = counts.hasAttendanceData ?
    'Attendance mode is locked for the current academic year. You can change this only when creating a new academic year.' :
    attendanceMode ?
      'Attendance mode can still be updated because no attendance has been recorded for this academic year yet.' :
      'Select the attendance mode for this academic year before daily operations begin.';

  return {
    academicYearId: academicYear.id,
    attendanceMode,
    canChange: !counts.hasAttendanceData,
    hasAttendanceData: counts.hasAttendanceData,
    dailyAttendanceCount: counts.dailyAttendanceCount,
    periodAttendanceCount: counts.periodAttendanceCount,
    message,
  };
}

async function assertNotificationPermission(
    client,
    firebaseUid,
    {
      classId,
      studentId,
      type,
      userIds,
    },
) {
  const caller = await loadCallerContext(client, firebaseUid);
  if (!caller) {
    throw new HttpsError(
        'permission-denied',
        'The signed-in user is not provisioned in Vidya Nexus.',
    );
  }

  const elevatedRoles = new Set([
    'principal',
    'admin',
    'platform_admin',
  ]);
  if (elevatedRoles.has(String(caller.role).toLowerCase())) {
    return caller;
  }

  if (String(caller.role).toLowerCase() === 'parent') {
    if (String(type).toLowerCase() !== 'leave' || !classId || !studentId) {
      throw new HttpsError(
          'permission-denied',
          'Parents can only dispatch leave notifications for their child.',
      );
    }

    const access = await client.query(
        `
          select c.class_teacher_id
          from students s
          join classes c on c.id = s.class_id
          where s.id = $1
            and s.class_id = $2
            and s.parent_id = $3
          limit 1
        `,
        [studentId, classId, caller.id],
    );
    const classTeacherId = access.rows[0]?.class_teacher_id;
    const targets = normalizeUserIds(userIds);
    if (!classTeacherId ||
        !targets.length ||
        targets.some((userId) => userId !== classTeacherId)) {
      throw new HttpsError(
          'permission-denied',
          'Parent leave notifications can only target the class teacher.',
      );
    }
    return caller;
  }

  if (String(caller.role).toLowerCase() !== 'teacher' || !classId) {
    throw new HttpsError(
        'permission-denied',
        'Only teachers and principals can dispatch class notifications.',
    );
  }

  const access = await client.query(
      `
        select 1
        from classes c
        left join timetable t
          on t.class_id = c.id
         and t.teacher_id = $2
        where c.id = $1
          and (c.class_teacher_id = $2 or t.teacher_id = $2)
        limit 1
      `,
      [classId, caller.id],
  );

  if (!access.rowCount) {
    throw new HttpsError(
        'permission-denied',
        'You do not have access to dispatch notifications for this class.',
    );
  }

  return caller;
}

async function saveSubjectConfigurationTransaction(
    client,
    academicYear,
    payload,
) {
  await ensureStudentSubjectSchema(client);

  const syllabusId = String(payload?.syllabusId ?? '').trim();
  const inputByClass = payload?.classSubjectsByClass ?? {};

  if (!syllabusId || typeof inputByClass !== 'object' || inputByClass === null) {
    throw new HttpsError(
        'invalid-argument',
        'syllabusId and classSubjectsByClass are required.',
    );
  }

  const syllabusResult = await client.query(
      `
        select id
        from syllabus_boards
        where id = $1::uuid
        limit 1
      `,
      [syllabusId],
  );
  if (!syllabusResult.rowCount) {
    throw new HttpsError(
        'invalid-argument',
        'Selected syllabus board was not found.',
    );
  }

  const classesResult = await client.query(
      `
        select id, grade, section
        from classes
        where branch_id = $1::uuid
          and academic_year_id = $2::uuid
        order by grade asc, section asc
      `,
      [academicYear.branch_id, academicYear.id],
  );
  const classes = classesResult.rows;
  if (!classes.length) {
    throw new HttpsError(
        'failed-precondition',
        'Create classes for this academic year before saving subject configuration.',
    );
  }

  const knownClassIds = new Set(classes.map((schoolClass) => schoolClass.id));
  const submittedClassIds = Object.keys(inputByClass);
  const invalidClassIds = submittedClassIds.filter((classId) => !knownClassIds.has(classId));
  if (invalidClassIds.length) {
    throw new HttpsError(
        'invalid-argument',
        'Subject configuration contains classes outside the selected academic year.',
    );
  }

  const missingClassIds = classes
      .map((schoolClass) => schoolClass.id)
      .filter((classId) => !submittedClassIds.includes(classId));
  if (missingClassIds.length) {
    throw new HttpsError(
        'failed-precondition',
        'Class list changed while saving subjects. Reload and try again.',
    );
  }

  const desiredByClass = new Map();
  for (const schoolClass of classes) {
    const subjectNames = normalizeSubjectList(inputByClass[schoolClass.id]);
    if (!subjectNames.length) {
      throw new HttpsError(
          'invalid-argument',
          `Grade ${schoolClass.grade}-${schoolClass.section} must have at least one subject before saving.`,
      );
    }
    desiredByClass.set(schoolClass.id, subjectNames);
  }

  const classIds = classes.map((schoolClass) => schoolClass.id);
  const existingResult = await client.query(
      `
        select
          id,
          class_id,
          subject_name,
          teacher_id,
          is_active,
          lower(regexp_replace(trim(subject_name), '\s+', ' ', 'g')) as normalized_name
        from class_subjects
        where class_id = any($1::uuid[])
        order by class_id asc, is_active desc, id asc
      `,
      [classIds],
  );

  const existingByClass = new Map();
  for (const row of existingResult.rows) {
    const classRows = existingByClass.get(row.class_id) ?? [];
    classRows.push(row);
    existingByClass.set(row.class_id, classRows);
  }

  let insertedCount = 0;
  let reactivatedCount = 0;
  let updatedCount = 0;
  let duplicateCount = 0;
  const keptSubjectIds = new Set();
  const subjectIdsToDeactivate = new Set();
  const mergePairs = [];

  await client.query('begin');
  try {
    await client.query(
        `
          insert into school_syllabus_config (
            organization_id,
            branch_id,
            syllabus_id,
            academic_year_id
          )
          values ($1::uuid, $2::uuid, $3::uuid, $4::uuid)
          on conflict (branch_id, academic_year_id)
          do update set syllabus_id = excluded.syllabus_id
        `,
        [
          academicYear.organization_id,
          academicYear.branch_id,
          syllabusId,
          academicYear.id,
        ],
    );

    for (const schoolClass of classes) {
      const desiredSubjects = desiredByClass.get(schoolClass.id) ?? [];
      const existingRows = existingByClass.get(schoolClass.id) ?? [];
      const groupedRows = new Map();
      for (const row of existingRows) {
        const rows = groupedRows.get(row.normalized_name) ?? [];
        rows.push(row);
        groupedRows.set(row.normalized_name, rows);
      }

      const desiredKeys = new Set();
      for (const subjectName of desiredSubjects) {
        const normalizedName = normalizeSubjectKey(subjectName);
        desiredKeys.add(normalizedName);

        const existingMatches = groupedRows.get(normalizedName) ?? [];
        if (!existingMatches.length) {
          const insertResult = await client.query(
              `
                insert into class_subjects (
                  class_id,
                  subject_name,
                  teacher_id,
                  is_active
                )
                values ($1::uuid, $2, null, true)
                returning id
              `,
              [schoolClass.id, subjectName],
          );
          insertedCount += 1;
          keptSubjectIds.add(insertResult.rows[0].id);
          continue;
        }

        const keeper = existingMatches.find((row) => row.subject_name === subjectName) ??
          existingMatches[0];
        keptSubjectIds.add(keeper.id);
        if (!keeper.is_active || keeper.subject_name !== subjectName) {
          await client.query(
              `
                update class_subjects
                set subject_name = $2,
                    is_active = true
                where id = $1::uuid
              `,
              [keeper.id, subjectName],
          );
          if (!keeper.is_active) {
            reactivatedCount += 1;
          }
          if (keeper.subject_name !== subjectName) {
            updatedCount += 1;
          }
        }

        for (const duplicateRow of existingMatches) {
          if (duplicateRow.id === keeper.id) {
            continue;
          }
          duplicateCount += 1;
          mergePairs.push({
            sourceId: duplicateRow.id,
            keepId: keeper.id,
          });
          subjectIdsToDeactivate.add(duplicateRow.id);
        }
      }

      for (const row of existingRows) {
        if (desiredKeys.has(row.normalized_name)) {
          continue;
        }
        subjectIdsToDeactivate.add(row.id);
      }
    }

    if (mergePairs.length) {
      const sourceIds = mergePairs.map((item) => item.sourceId);
      const pairValues = [];
      const pairParams = [];
      let paramIndex = 1;
      for (const pair of mergePairs) {
        pairValues.push(`($${paramIndex++}::uuid, $${paramIndex++}::uuid)`);
        pairParams.push(pair.sourceId, pair.keepId);
      }

      await client.query(
          `
            delete from teacher_subjects ts
            using teacher_subjects existing,
                  (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where ts.class_subject_id = pair.source_id
              and existing.class_subject_id = pair.keep_id
              and existing.teacher_id = ts.teacher_id
          `,
          pairParams,
      );

      await client.query(
          `
            delete from student_subject_selections sss
            using student_subject_selections existing,
                  (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where sss.class_subject_id = pair.source_id
              and existing.class_subject_id = pair.keep_id
              and existing.student_id = sss.student_id
          `,
          pairParams,
      );

      await client.query(
          `
            update teacher_subjects ts
            set class_subject_id = pair.keep_id,
                subject_name = cs.subject_name
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            join class_subjects cs
              on cs.id = pair.keep_id
            where ts.class_subject_id = pair.source_id
          `,
          pairParams,
      );

      await client.query(
          `
            update timetable t
            set class_subject_id = pair.keep_id
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where t.class_subject_id = pair.source_id
          `,
          pairParams,
      );

      await client.query(
          `
            update class_window_entries cwe
            set class_subject_id = pair.keep_id
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where cwe.class_subject_id = pair.source_id
          `,
          pairParams,
      );

      await client.query(
          `
            update marks m
            set class_subject_id = pair.keep_id
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where m.class_subject_id = pair.source_id
          `,
          pairParams,
      );

      await client.query(
          `
            update student_language_selections sls
            set class_subject_id = pair.keep_id
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where sls.class_subject_id = pair.source_id
          `,
          pairParams,
      );

      await client.query(
          `
            update student_subject_selections sss
            set class_subject_id = pair.keep_id,
                updated_at = now()
            from (values ${pairValues.join(', ')}) as pair(source_id, keep_id)
            where sss.class_subject_id = pair.source_id
          `,
          pairParams,
      );
    }

    const activeSubjectIds = [...keptSubjectIds];
    if (activeSubjectIds.length) {
      await client.query(
          `
            update teacher_subjects ts
            set subject_name = cs.subject_name
            from class_subjects cs
            where ts.class_subject_id = cs.id
              and cs.id = any($1::uuid[])
          `,
          [activeSubjectIds],
      );

      await client.query(
          `
            update timetable t
            set subject = cs.subject_name
            from class_subjects cs
            where t.class_subject_id = cs.id
              and cs.id = any($1::uuid[])
          `,
          [activeSubjectIds],
      );

      await client.query(
          `
            update class_window_entries cwe
            set subject = cs.subject_name
            from class_subjects cs
            where cwe.class_subject_id = cs.id
              and cs.id = any($1::uuid[])
          `,
          [activeSubjectIds],
      );

      await client.query(
          `
            update marks m
            set subject = cs.subject_name
            from class_subjects cs
            where m.class_subject_id = cs.id
              and cs.id = any($1::uuid[])
          `,
          [activeSubjectIds],
      );
    }

    const idsToDeactivate = [...subjectIdsToDeactivate].filter(
        (subjectId) => !keptSubjectIds.has(subjectId),
    );
    if (idsToDeactivate.length) {
      await client.query(
          `
            delete from teacher_subjects
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            update timetable
            set class_subject_id = null
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            update class_window_entries
            set class_subject_id = null
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            update marks
            set class_subject_id = null
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            update student_language_selections
            set class_subject_id = null
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            delete from student_subject_selections
            where class_subject_id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );

      await client.query(
          `
            update class_subjects
            set is_active = false,
                teacher_id = null
            where id = any($1::uuid[])
          `,
          [idsToDeactivate],
      );
    }

    await client.query('commit');

    return {
      academicYearId: academicYear.id,
      syllabusId,
      savedClassCount: classes.length,
      activeSubjectCount: activeSubjectIds.length,
      insertedSubjectCount: insertedCount,
      reactivatedSubjectCount: reactivatedCount,
      updatedSubjectCount: updatedCount,
      removedSubjectCount: idsToDeactivate.length,
      duplicateSubjectCount: duplicateCount,
    };
  } catch (error) {
    await client.query('rollback');
    throw error;
  }
}

async function deactivateInvalidTokens(client, tokens) {
  if (!tokens.length) {
    return;
  }

  await client.query(
      `
        update device_tokens
        set is_active = false,
            updated_at = now()
        where token = any($1::text[])
      `,
      [tokens],
  );
}

async function sendPushToUsers(client, payload) {
  const userIds = normalizeUserIds(payload.userIds);
  if (!userIds.length) {
    return { targetedUsers: 0, targetedTokens: 0, sentTokens: 0 };
  }

  const tokenResult = await client.query(
      `
        select distinct token
        from device_tokens
        where is_active = true
          and user_id = any($1::uuid[])
      `,
      [userIds],
  );

  const tokens = tokenResult.rows
      .map((row) => row.token)
      .filter((token) => typeof token === 'string' && token.length > 0);
  if (!tokens.length) {
    return {
      targetedUsers: userIds.length,
      targetedTokens: 0,
      sentTokens: 0,
    };
  }

  const invalidTokens = [];
  let sentTokens = 0;
  for (const tokenChunk of chunk(tokens, 500)) {
    const response = await admin.messaging().sendEachForMulticast({
      tokens: tokenChunk,
      notification: {
        title: payload.title,
        body: payload.message,
      },
      data: buildMessageData(payload),
    });
    sentTokens += response.successCount;

    response.responses.forEach((result, index) => {
      if (
        result.success ||
        !result.error ||
        ![
          'messaging/invalid-registration-token',
          'messaging/registration-token-not-registered',
        ].includes(result.error.code)
      ) {
        return;
      }
      invalidTokens.push(tokenChunk[index]);
    });
  }

  await deactivateInvalidTokens(client, invalidTokens);

  return {
    targetedUsers: userIds.length,
    targetedTokens: tokens.length,
    sentTokens,
  };
}

async function insertNotificationIfMissing(client, payload) {
  const result = await client.query(
      `
        insert into notifications (
          user_id,
          title,
          message,
          type,
          class_id,
          student_id,
          click_action,
          metadata,
          is_read,
          created_at
        )
        select
          $1::uuid,
          $2,
          $3,
          $4,
          $5::uuid,
          $6::uuid,
          $7,
          $8,
          false,
          now()
        where not exists (
          select 1
          from notifications
          where user_id = $1::uuid
            and type = $4
            and coalesce(class_id::text, '') = coalesce($5::text, '')
            and coalesce(student_id::text, '') = coalesce($6::text, '')
            and coalesce(metadata, '') = coalesce($8, '')
            and created_at::date = current_date
        )
        returning id
      `,
      [
        payload.userId,
        payload.title,
        payload.message,
        payload.type,
        payload.classId ?? null,
        payload.studentId ?? null,
        payload.clickAction ?? null,
        payload.metadata ?? null,
      ],
  );

  return result.rowCount > 0;
}

async function insertFeeReminderIfMissing(client, payload) {
  const result = await client.query(
      `
        insert into fee_reminders (
          student_id,
          message,
          sent_at,
          category,
          status
        )
        select
          $1::uuid,
          $2,
          now(),
          $3,
          $4
        where not exists (
          select 1
          from fee_reminders
          where student_id = $1::uuid
            and message = $2
            and sent_at::date = current_date
        )
        returning id
      `,
      [
        payload.studentId,
        payload.message,
        payload.category ?? 'academic',
        payload.status,
      ],
  );

  return result.rowCount > 0;
}

function nextBirthdayDate(dob, today) {
  const month = dob.getUTCMonth();
  const day = dob.getUTCDate();
  let next = new Date(Date.UTC(today.getUTCFullYear(), month, day));
  if (next < today) {
    next = new Date(Date.UTC(today.getUTCFullYear() + 1, month, day));
  }
  return next;
}

async function collectBirthdayReminders(client, today) {
  const result = await client.query(
      `
        select
          s.id as student_id,
          s.name as student_name,
          s.dob,
          s.parent_id as user_id,
          s.class_id,
          c.grade,
          c.section
        from students s
        join classes c
          on c.id = s.class_id
        where s.parent_id is not null
          and s.dob is not null
          and coalesce(s.status, 'active') = 'active'
      `,
  );

  return result.rows
      .map((row) => {
        const birthday = nextBirthdayDate(
            parseIsoDate(dateOnlyString(row.dob)),
            today,
        );
        const daysUntil = differenceInDays(birthday, today);
        if (daysUntil !== 0) {
          return null;
        }

        const title = 'Birthday Today';
        const message = `${row.student_name} has a birthday today.`;
        return {
          userId: row.user_id,
          studentId: row.student_id,
          classId: row.class_id,
          title,
          message,
          type: 'birthday',
          clickAction: 'dashboard',
          metadata: JSON.stringify({
            category: 'birthday',
            studentId: row.student_id,
            daysUntil,
            birthdayDate: birthday.toISOString().split('T')[0],
          }),
        };
      })
      .filter(Boolean);
}

async function collectEventReminders(client, windowStart, windowEnd) {
  await ensureSchoolCalendarSchema(client);
  const eventResult = await client.query(
      `
        select
          id,
          branch_id,
          title,
          description,
          event_date,
          coalesce(event_type, 'event') as event_type,
          coalesce(applicable_to, 'all') as applicable_to,
          grade,
          class_id
        from events
        where event_date between $1 and $2
        order by event_date asc
      `,
      [windowStart, windowEnd],
  );

  const reminders = [];
  for (const event of eventResult.rows) {
    const audience = await resolveCalendarAudienceUserIds(client, {
      branchId: event.branch_id,
      applicableTo: normalizeCalendarApplicableTo(event.applicable_to) ?? 'all',
      grade: event.grade === null || event.grade === undefined ? null : Number(event.grade),
      classId: event.class_id ?? null,
    });
    if (!audience.length) {
      continue;
    }

    const eventDate = parseIsoDate(dateOnlyString(event.event_date));
    const daysUntil = differenceInDays(eventDate, parseIsoDate(windowStart));
    const itemType = normalizeCalendarType(event.event_type) ?? 'event';
    const title = daysUntil === 0 ?
      (itemType === 'activity' ? 'Activity Today' : 'Event Today') :
      (itemType === 'activity' ? 'Upcoming Activity' : 'Upcoming Event');
    const message =
        daysUntil === 0
            ? `${event.title} is happening today.`
            : `${event.title} is on ${formatShortDate(eventDate)}.`;

    for (const userId of audience) {
      reminders.push({
        userId,
        title,
        message,
        type: 'event',
        clickAction: 'calendar',
        metadata: JSON.stringify({
          category: 'event',
          eventId: event.id,
          eventType: itemType,
          eventDate: eventDate.toISOString().split('T')[0],
        }),
      });
    }
  }

  return reminders;
}

async function collectAcademicFeeReminders(client, windowStart, windowEnd) {
  const result = await client.query(
      `
        select
          sfa.student_id,
          s.parent_id as user_id,
          s.class_id,
          s.name as student_name,
          fs.name as fee_structure_name,
          fi.id as installment_id,
          fi.name as installment_name,
          fi.amount as installment_amount,
          fi.due_date,
          coalesce((
            select sum(fp.amount_paid)
            from fee_payments fp
            where fp.student_id = sfa.student_id
          ), 0) as total_paid,
          coalesce((
            select sum(fi2.amount)
            from fee_installments fi2
            where fi2.fee_structure_id = sfa.fee_structure_id
              and fi2.due_date <= fi.due_date
          ), 0) as cumulative_due
        from student_fee_assignments sfa
        join students s
          on s.id = sfa.student_id
        join fee_structures fs
          on fs.id = sfa.fee_structure_id
        join fee_installments fi
          on fi.fee_structure_id = sfa.fee_structure_id
        where s.parent_id is not null
          and fi.due_date between $1 and $2
      `,
      [windowStart, windowEnd],
  );

  return result.rows
      .filter((row) => Number(row.total_paid) < Number(row.cumulative_due))
      .map((row) => {
        const dueDate = parseIsoDate(dateOnlyString(row.due_date));
        const message =
            `${row.installment_name} for ${row.student_name} is due on ${formatShortDate(
                dueDate,
            )}.`;
        return {
          reminder: {
            studentId: row.student_id,
            message,
            category: 'academic',
            status: 'due_soon',
          },
          notification: {
            userId: row.user_id,
            studentId: row.student_id,
            classId: row.class_id,
            title: 'Fee Reminder',
            message,
            type: 'fee',
            clickAction: 'fees',
            metadata: JSON.stringify({
              category: 'fee',
              installmentId: row.installment_id,
              dueDate: dueDate.toISOString().split('T')[0],
            }),
          },
        };
      });
}

async function collectNonAcademicFeeReminders(client, todayIso) {
  const tomorrowIso = addDays(parseIsoDate(todayIso), 1)
      .toISOString()
      .split('T')[0];

  const result = await client.query(
      `
        select
          na.id as assignment_id,
          na.student_id,
          s.parent_id as user_id,
          s.class_id,
          s.name as student_name,
          item.id as fee_item_id,
          item.title,
          item.amount,
          item.due_date,
          item.category
        from non_academic_fee_assignments na
        join non_academic_fee_items item
          on item.id = na.non_academic_fee_item_id
        join students s
          on s.id = na.student_id
        where s.parent_id is not null
          and item.is_active = true
          and lower(coalesce(na.status, 'pending')) = 'pending'
          and item.due_date <= $2
          and item.due_date >= ($1::date - interval '30 day')
      `,
      [todayIso, tomorrowIso],
  );

  return result.rows.map((row) => {
    const dueDate = parseIsoDate(dateOnlyString(row.due_date));
    const today = parseIsoDate(todayIso);
    const daysUntilDue = differenceInDays(dueDate, today);
    let title = 'Fee Reminder';
    let message =
        `${row.title} for ${row.student_name} is due on ${formatShortDate(
            dueDate,
        )}.`;
    let status = 'due_soon';

    if (daysUntilDue === 1) {
      title = 'Fee Due Tomorrow';
      message =
          `${row.title} for ${row.student_name} is due tomorrow (${formatShortDate(
              dueDate,
          )}).`;
      status = 'due_tomorrow';
    } else if (daysUntilDue === 0) {
      title = 'Fee Due Today';
      message = `${row.title} for ${row.student_name} is due today.`;
      status = 'due_today';
    } else if (daysUntilDue < 0) {
      title = 'Fee Overdue';
      message =
          `${row.title} for ${row.student_name} is overdue since ${formatShortDate(
              dueDate,
          )}.`;
      status = 'overdue';
    }

    return {
      reminder: {
        studentId: row.student_id,
        message,
        category: 'non_academic',
        status,
      },
      notification: {
        userId: row.user_id,
        studentId: row.student_id,
        classId: row.class_id,
        title,
        message,
        type: 'fee',
        clickAction: 'fees',
        metadata: JSON.stringify({
          category: 'non_academic_fee',
          feeItemId: row.fee_item_id,
          assignmentId: row.assignment_id,
          dueDate: dueDate.toISOString().split('T')[0],
          amount: Number(row.amount),
          feeCategory: row.category,
          status,
        }),
      },
    };
  });
}

async function collectAcademicFeeEntryReminders(client, todayIso) {
  const tomorrowIso = addDays(parseIsoDate(todayIso), 1)
      .toISOString()
      .split('T')[0];

  const result = await client.query(
      `
        select
          afe.id as entry_id,
          afe.student_id,
          afe.class_id,
          afe.name as fee_name,
          afe.amount,
          afe.due_date,
          afe.status,
          s.parent_id as user_id,
          s.name as student_name
        from academic_fee_entries afe
        join students s
          on s.id = afe.student_id
        where s.parent_id is not null
          and lower(afe.status) in ('pending', 'paid')
          and (
            lower(afe.status) = 'paid'
            or (
              afe.due_date <= $2
              and afe.due_date >= ($1::date - interval '30 day')
            )
          )
      `,
      [todayIso, tomorrowIso],
  );

  return result.rows.map((row) => {
    const dueDate = parseIsoDate(dateOnlyString(row.due_date));
    const today = parseIsoDate(todayIso);
    const daysUntilDue = differenceInDays(dueDate, today);
    const entryStatus = String(row.status ?? '').toLowerCase();
    let title = 'Academic Fee Reminder';
    let message =
        `${row.fee_name} (₹${Number(row.amount).toFixed(0)}) for ${row.student_name} is due on ${formatShortDate(
            dueDate,
        )}.`;
    let status = 'due_soon';

    if (entryStatus === 'paid') {
      title = 'Academic Fee Pending Closure';
      message =
          `${row.fee_name} for ${row.student_name} has been marked paid and will stay active until the school closes it.`;
      status = 'awaiting_closure';
    } else if (daysUntilDue === 1) {
      title = 'Academic Fee Due Tomorrow';
      message =
          `${row.fee_name} (₹${Number(row.amount).toFixed(0)}) for ${row.student_name} is due tomorrow.`;
      status = 'due_tomorrow';
    } else if (daysUntilDue === 0) {
      title = 'Academic Fee Due Today';
      message = `${row.fee_name} (₹${Number(row.amount).toFixed(0)}) for ${row.student_name} is due today. Please complete payment.`;
      status = 'due_today';
    } else if (daysUntilDue < 0) {
      title = 'Academic Fee Overdue';
      message =
          `${row.fee_name} (₹${Number(row.amount).toFixed(0)}) for ${row.student_name} is overdue since ${formatShortDate(
              dueDate,
          )}. Please complete payment.`;
      status = 'overdue';
    }

    return {
      reminder: {
        studentId: row.student_id,
        message,
        category: 'academic_entry',
        status,
      },
      notification: {
        userId: row.user_id,
        studentId: row.student_id,
        classId: row.class_id,
        title,
        message,
        type: 'fee',
        clickAction: 'fees',
        metadata: JSON.stringify({
          category: 'academic_fee_entry',
          entryId: row.entry_id,
          dueDate: dueDate.toISOString().split('T')[0],
          amount: Number(row.amount),
          status,
        }),
      },
    };
  });
}

exports.dispatchNotificationPush = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to dispatch notifications.',
        );
      }

      const userIds = normalizeUserIds(request.data?.userIds);
      const title = String(request.data?.title ?? '').trim();
      const message = String(request.data?.message ?? '').trim();
      const type = String(request.data?.type ?? 'general').trim();
      const classId = request.data?.classId
          ? String(request.data.classId).trim()
          : null;
      const studentId = request.data?.studentId
          ? String(request.data.studentId).trim()
          : null;
      const clickAction = request.data?.clickAction
          ? String(request.data.clickAction).trim()
          : null;
      const metadata = request.data?.metadata
          ? String(request.data.metadata)
          : null;

      if (!userIds.length || !title || !message) {
        throw new HttpsError(
            'invalid-argument',
            'userIds, title, and message are required.',
        );
      }

      return withClient(async (client) => {
        await assertNotificationPermission(client, request.auth, {
          classId,
          studentId,
          type,
          userIds,
        });
        return sendPushToUsers(client, {
          userIds,
          title,
          message,
          type,
          classId,
          studentId,
          clickAction,
          metadata,
        });
      });
    },
);

exports.getAttendanceModeStatus = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to view attendance configuration.',
        );
      }

      const academicYearId = String(request.data?.academicYearId ?? '').trim();
      if (!academicYearId) {
        throw new HttpsError(
            'invalid-argument',
            'academicYearId is required.',
        );
      }

      return withClient(async (client) => {
        const {academicYear} = await assertAttendanceModePermission(
            client,
            request.auth,
            academicYearId,
        );
        const counts = await getAcademicYearAttendanceCounts(
            client,
            academicYearId,
        );
        return buildAttendanceModeStatus(academicYear, counts);
      });
    },
);

exports.updateAttendanceMode = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to update attendance configuration.',
        );
      }

      const academicYearId = String(request.data?.academicYearId ?? '').trim();
      const attendanceMode = normalizeAttendanceMode(request.data?.attendanceMode);
      if (!academicYearId || !attendanceMode) {
        throw new HttpsError(
            'invalid-argument',
            'academicYearId and a valid attendanceMode are required.',
        );
      }

      return withClient(async (client) => {
        const {academicYear} = await assertAttendanceModePermission(
            client,
            request.auth,
            academicYearId,
        );
        const counts = await getAcademicYearAttendanceCounts(
            client,
            academicYearId,
        );
        const currentMode = normalizeAttendanceMode(academicYear.attendance_mode);

        if (counts.hasAttendanceData && currentMode !== attendanceMode) {
          throw new HttpsError(
              'failed-precondition',
              'Attendance mode is locked for the current academic year. You can change this only when creating a new academic year.',
          );
        }

        await client.query(
            `
              update academic_years
              set attendance_mode = $2
              where id = $1::uuid
            `,
            [academicYearId, attendanceMode],
        );

        return buildAttendanceModeStatus(
            {...academicYear, attendance_mode: attendanceMode},
            counts,
            attendanceMode,
        );
      });
    },
);

exports.saveSubjectConfiguration = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to update subject configuration.',
        );
      }

      const academicYearId = String(request.data?.academicYearId ?? '').trim();
      if (!academicYearId) {
        throw new HttpsError(
            'invalid-argument',
            'academicYearId is required.',
        );
      }

      return withClient(async (client) => {
        const {academicYear} = await assertSubjectConfigurationPermission(
            client,
            request.auth,
            academicYearId,
        );
        const result = await saveSubjectConfigurationTransaction(
            client,
            academicYear,
            request.data ?? {},
        );
        logger.info('Subject configuration saved.', {
          academicYearId,
          branchId: academicYear.branch_id,
          activeSubjectCount: result.activeSubjectCount,
          removedSubjectCount: result.removedSubjectCount,
          duplicateSubjectCount: result.duplicateSubjectCount,
        });
        return result;
      });
    },
);

exports.getUserAccessState = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to load account access state.',
        );
      }

      return withClient(async (client) => {
        await ensureUserAccessSchema(client);
        const caller = await loadCallerContext(client, request.auth);
        if (!caller) {
          throw new HttpsError(
              'permission-denied',
              'The signed-in user is not provisioned in Vidya Nexus.',
          );
        }
        const result = await client.query(
            `
              select
                id,
                email,
                phone,
                role,
                requires_password_setup
              from users
              where id = $1::uuid
              limit 1
            `,
            [caller.id],
        );
        const user = result.rows[0];
        return {
          userId: user.id,
          role: normalizeRole(user.role),
          hasEmail: Boolean(String(user.email ?? '').trim()),
          hasPhone: Boolean(String(user.phone ?? '').trim()),
          requiresPasswordSetup: Boolean(user.requires_password_setup),
        };
      });
    },
);

exports.markUserPasswordSetupRequired = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to manage password setup.',
        );
      }

      const userId = String(request.data?.userId ?? '').trim();
      if (!userId) {
        throw new HttpsError(
            'invalid-argument',
            'userId is required.',
        );
      }

      return withClient(async (client) => {
        await ensureUserAccessSchema(client);
        await assertPasswordSetupManagementPermission(
            client,
            request.auth,
            userId,
        );
        await client.query(
            `
              update users
              set requires_password_setup = true,
                  password_setup_requested_at = now()
              where id = $1::uuid
            `,
            [userId],
        );
        return {userId, requiresPasswordSetup: true};
      });
    },
);

exports.completePasswordSetup = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to complete password setup.',
        );
      }

      return withClient(async (client) => {
        await ensureUserAccessSchema(client);
        const caller = await loadCallerContext(client, request.auth);
        if (!caller) {
          throw new HttpsError(
              'permission-denied',
              'The signed-in user is not provisioned in Vidya Nexus.',
          );
        }
        const result = await client.query(
            `
              update users
              set requires_password_setup = false,
                  password_setup_completed_at = now()
              where id = $1::uuid
              returning id
            `,
            [caller.id],
        );
        return {
          userId: result.rows[0].id,
          requiresPasswordSetup: false,
        };
      });
    },
);

exports.upsertDeviceToken = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to register a device token.',
        );
      }

      const token = String(request.data?.token ?? '').trim();
      const platform = String(request.data?.platform ?? 'mobile').trim() || 'mobile';
      const deviceId = String(request.data?.deviceId ?? '').trim() || null;
      if (!token) {
        throw new HttpsError(
            'invalid-argument',
            'token is required.',
        );
      }

      return withClient(async (client) => {
        const caller = await loadCallerContext(client, request.auth);
        if (!caller) {
          throw new HttpsError(
              'permission-denied',
              'The signed-in user is not provisioned in Vidya Nexus.',
          );
        }

        const result = await client.query(
            `
              insert into device_tokens (
                user_id,
                token,
                platform,
                device_id,
                is_active,
                updated_at
              )
              values ($1::uuid, $2, $3, $4, true, now())
              on conflict (token)
              do update set
                user_id = excluded.user_id,
                platform = excluded.platform,
                device_id = excluded.device_id,
                is_active = true,
                updated_at = now()
              returning id
            `,
            [caller.id, token, platform, deviceId],
        );

        return {
          deviceTokenId: result.rows[0]?.id ?? null,
          token,
          platform,
          isActive: true,
        };
      });
    },
);

exports.getStudentSubjectConfiguration = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to view student subject configuration.',
        );
      }

      const classId = String(request.data?.classId ?? '').trim();
      if (!classId) {
        throw new HttpsError(
            'invalid-argument',
            'classId is required.',
        );
      }

      return withClient(async (client) => {
        await assertStudentSubjectReadPermission(
            client,
            request.auth,
            classId,
        );
        return queryStudentSubjectConfiguration(client, classId);
      });
    },
);

exports.saveStudentSubjectConfiguration = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to update student subject configuration.',
        );
      }

      const classId = String(request.data?.classId ?? '').trim();
      if (!classId) {
        throw new HttpsError(
            'invalid-argument',
            'classId is required.',
        );
      }

      return withClient(async (client) => {
        const {caller, schoolClass} = await assertStudentSubjectWritePermission(
            client,
            request.auth,
            classId,
        );
        const result = await saveStudentSubjectConfigurationTransaction(
            client,
            caller,
            schoolClass,
            request.data ?? {},
        );
        logger.info('Student subject configuration saved.', {
          classId,
          classLabel: result.classLabel,
          studentCount: result.students.length,
          hasAnyCustomSelections: result.hasAnyCustomSelections,
        });
        return result;
      });
    },
);

exports.getParentStudentSubjectView = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to load the parent subject view.',
        );
      }

      const classId = String(request.data?.classId ?? '').trim();
      const studentId = String(request.data?.studentId ?? '').trim();
      if (!classId || !studentId) {
        throw new HttpsError(
            'invalid-argument',
            'classId and studentId are required.',
        );
      }

      return withClient(async (client) => {
        await assertParentStudentSubjectPermission(
            client,
            request.auth,
            classId,
            studentId,
        );
        const configuration = await queryStudentSubjectConfiguration(
            client,
            classId,
            {studentIds: [studentId]},
        );
        const student = configuration.students[0];
        return {
          classId: configuration.classId,
          classLabel: configuration.classLabel,
          classSubjects: configuration.classSubjects,
          student: student ?? null,
        };
      });
    },
);

exports.getSchoolCalendarEntries = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to view the school calendar.',
        );
      }

      const branchId = String(request.data?.branchId ?? '').trim();
      const startDate = validateIsoDate(request.data?.startDate, 'startDate');
      const endDate = validateIsoDate(request.data?.endDate, 'endDate');
      if (!branchId) {
        throw new HttpsError(
            'invalid-argument',
            'branchId is required.',
        );
      }

      return withClient(async (client) => {
        await ensureSchoolCalendarSchema(client);
        await assertSchoolCalendarPermission(client, request.auth, branchId);
        return {
          entries: await querySchoolCalendarEntries(client, {
            branchId,
            startDate,
            endDate,
          }),
        };
      });
    },
);

exports.getParentSchoolCalendarEntries = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to view the parent school calendar.',
        );
      }

      const branchId = String(request.data?.branchId ?? '').trim();
      const startDate = validateIsoDate(request.data?.startDate, 'startDate');
      const endDate = validateIsoDate(request.data?.endDate, 'endDate');
      if (!branchId) {
        throw new HttpsError(
            'invalid-argument',
            'branchId is required.',
        );
      }

      return withClient(async (client) => {
        await ensureSchoolCalendarSchema(client);
        const {linkedStudents} = await assertParentSchoolCalendarPermission(
            client,
            request.auth,
            branchId,
        );
        const allowedGrades = [
          ...new Set(
              linkedStudents
                  .map((row) => Number(row.grade))
                  .filter((value) => Number.isInteger(value)),
          ),
        ];
        const allowedClassIds = [
          ...new Set(
              linkedStudents
                  .map((row) => String(row.class_id ?? '').trim())
                  .filter(Boolean),
          ),
        ];
        return {
          entries: await querySchoolCalendarEntries(client, {
            branchId,
            startDate,
            endDate,
            allowedGrades,
            allowedClassIds,
          }),
        };
      });
    },
);

exports.saveSchoolCalendarEntry = onCall(
    {
      region: REGION,
      secrets: [DATABASE_URL],
    },
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to update the school calendar.',
        );
      }

      const branchId = String(request.data?.branchId ?? '').trim();
      const title = normalizeCalendarLabel(request.data?.title);
      const type = normalizeCalendarType(request.data?.type);
      const applicableTo = normalizeCalendarApplicableTo(
          request.data?.applicableTo,
      );
      const date = validateIsoDate(request.data?.date, 'date');
      const description = normalizeCalendarLabel(request.data?.description);
      const requestedClassId = request.data?.classId ?
        String(request.data.classId).trim() :
        null;
      const requestedGrade = parseOptionalInteger(request.data?.grade);

      if (!branchId || !title || !type || !applicableTo) {
        throw new HttpsError(
            'invalid-argument',
            'branchId, title, type, date, and applicableTo are required.',
        );
      }

      return withClient(async (client) => {
        await ensureSchoolCalendarSchema(client);
        const caller = await assertSchoolCalendarPermission(
            client,
            request.auth,
            branchId,
        );

        let classId = null;
        let grade = requestedGrade;
        let classLabel = null;

        if (applicableTo === 'grade' && grade === null) {
          throw new HttpsError(
              'invalid-argument',
              'Select a grade when the calendar entry applies to a grade.',
          );
        }

        if (applicableTo === 'class') {
          if (!requestedClassId) {
            throw new HttpsError(
                'invalid-argument',
                'Select a class when the calendar entry applies to a class.',
            );
          }

          const classResult = await client.query(
              `
                select id, grade, section, branch_id
                from classes
                where id = $1::uuid
                limit 1
              `,
              [requestedClassId],
          );
          const schoolClass = classResult.rows[0];
          if (!schoolClass || schoolClass.branch_id !== branchId) {
            throw new HttpsError(
                'invalid-argument',
                'Selected class does not belong to this branch.',
            );
          }
          classId = schoolClass.id;
          grade = Number(schoolClass.grade);
          classLabel = `Grade ${schoolClass.grade}-${schoolClass.section}`;
        } else if (applicableTo === 'all') {
          grade = null;
        }

        if (type === 'holiday') {
          const duplicateHoliday = await client.query(
              `
                select id
                from holidays
                where branch_id = $1::uuid
                  and date = $2::date
                limit 1
              `,
              [branchId, date],
          );
          if (duplicateHoliday.rowCount) {
            throw new HttpsError(
                'already-exists',
                'A holiday already exists on this date for the branch.',
            );
          }
        } else {
          const duplicateEvent = await client.query(
              `
                select id
                from events
                where branch_id = $1::uuid
                  and event_date = $2::date
                  and lower(title) = lower($3)
                  and coalesce(event_type, 'event') = $4
                  and coalesce(applicable_to, 'all') = $5
                  and coalesce(class_id::text, '') = coalesce($6::text, '')
                  and coalesce(grade, -1) = coalesce($7, -1)
                limit 1
              `,
              [branchId, date, title, type, applicableTo, classId, grade],
          );
          if (duplicateEvent.rowCount) {
            throw new HttpsError(
                'already-exists',
                'A matching school calendar entry already exists for this date and scope.',
            );
          }
        }

        let insertedRow;
        if (type === 'holiday') {
          const insertHoliday = await client.query(
              `
                insert into holidays (
                  branch_id,
                  title,
                  date,
                  description,
                  applicable_to,
                  class_id,
                  grade,
                  created_by
                )
                values (
                  $1::uuid,
                  $2,
                  $3::date,
                  $4,
                  $5,
                  $6::uuid,
                  $7,
                  $8::uuid
                )
                returning
                  id::text as id,
                  title,
                  description,
                  date::text as date,
                  'holiday'::text as type,
                  applicable_to,
                  class_id::text,
                  grade,
                  $9::text as scope_label,
                  'holidays'::text as source_table
              `,
              [
                branchId,
                title,
                date,
                description || null,
                applicableTo,
                classId,
                grade,
                caller.id,
                calendarScopeLabel(applicableTo, grade, classLabel),
              ],
          );
          insertedRow = insertHoliday.rows[0];
        } else {
          const insertEvent = await client.query(
              `
                insert into events (
                  branch_id,
                  title,
                  description,
                  event_date,
                  event_type,
                  applicable_to,
                  class_id,
                  grade,
                  created_by
                )
                values (
                  $1::uuid,
                  $2,
                  $3,
                  $4::date,
                  $5,
                  $6,
                  $7::uuid,
                  $8,
                  $9::uuid
                )
                returning
                  id::text as id,
                  title,
                  description,
                  event_date::text as date,
                  event_type as type,
                  applicable_to,
                  class_id::text,
                  grade,
                  $10::text as scope_label,
                  'events'::text as source_table
              `,
              [
                branchId,
                title,
                description || null,
                date,
                type,
                applicableTo,
                classId,
                grade,
                caller.id,
                calendarScopeLabel(applicableTo, grade, classLabel),
              ],
          );
          insertedRow = insertEvent.rows[0];
        }

        const entry = mapSchoolCalendarRow(insertedRow);

        if (type === 'event') {
          const userIds = await resolveCalendarAudienceUserIds(client, {
            branchId,
            applicableTo,
            grade,
            classId,
          });
          const titleText = 'School Calendar Update';
          const message =
            `${title} is scheduled on ${formatShortDate(parseIsoDate(date))}.`;
          const metadata = JSON.stringify({
            category: 'school_calendar',
            entryId: entry.id,
            entryType: type,
            date,
            applicableTo,
            grade,
            classId,
          });

          for (const userId of userIds) {
            await insertNotificationIfMissing(client, {
              userId,
              title: titleText,
              message,
              type: 'calendar',
              classId: applicableTo === 'class' ? classId : null,
              studentId: null,
              clickAction: 'calendar',
              metadata,
            });
          }

          await sendPushToUsers(client, {
            userIds,
            title: titleText,
            message,
            type: 'calendar',
            classId: applicableTo === 'class' ? classId : null,
            clickAction: 'calendar',
            metadata,
          });
        }

        logger.info('School calendar entry saved.', {
          branchId,
          entryId: entry.id,
          type,
          applicableTo,
          grade,
          classId,
        });

        return {entry};
      });
    },
);

exports.dailyEngagementSweep = onSchedule(
    {
      region: REGION,
      schedule: '0 6 * * *',
      timeZone: TIME_ZONE,
      secrets: [DATABASE_URL],
    },
    async () => {
      const todayIso = isoDateInTimeZone();
      const today = parseIsoDate(todayIso);
      const threeDaysLaterIso = addDays(today, 3).toISOString().split('T')[0];

      await withClient(async (client) => {
        const birthdayNotifications = await collectBirthdayReminders(
            client,
            today,
        );
        const feeReminders = await collectAcademicFeeReminders(
            client,
            todayIso,
            threeDaysLaterIso,
        );
        const nonAcademicFeeReminders = await collectNonAcademicFeeReminders(
            client,
            todayIso,
        );
        const academicFeeEntryReminders = await collectAcademicFeeEntryReminders(
            client,
            todayIso,
        );

        for (const notification of [
          ...birthdayNotifications,
        ]) {
          const inserted = await insertNotificationIfMissing(client, notification);
          if (!inserted) {
            continue;
          }
          await sendPushToUsers(client, {
            userIds: [notification.userId],
            title: notification.title,
            message: notification.message,
            type: notification.type,
            classId: notification.classId,
            studentId: notification.studentId,
            clickAction: notification.clickAction,
            metadata: notification.metadata,
          });
        }

        for (const item of [...feeReminders, ...nonAcademicFeeReminders, ...academicFeeEntryReminders]) {
          const reminderInserted = await insertFeeReminderIfMissing(
              client,
              item.reminder,
          );
          const notificationInserted = await insertNotificationIfMissing(
              client,
              item.notification,
          );
          if (!reminderInserted && !notificationInserted) {
            continue;
          }
          await sendPushToUsers(client, {
            userIds: [item.notification.userId],
            title: item.notification.title,
            message: item.notification.message,
            type: item.notification.type,
            classId: item.notification.classId,
            studentId: item.notification.studentId,
            clickAction: item.notification.clickAction,
            metadata: item.notification.metadata,
          });
        }

        logger.info('Daily engagement sweep completed.', {
          birthdays: birthdayNotifications.length,
          events: 0,
          fees: feeReminders.length + nonAcademicFeeReminders.length,
          academicFeeEntries: academicFeeEntryReminders.length,
          date: todayIso,
        });
      });
    },
);
