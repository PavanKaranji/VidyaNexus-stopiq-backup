const {verifyAccessToken} = require('./auth');
const {withClient} = require('./db');
const {loadCallerContext, isPlatformRole, normalizeRole} = require('./caller_context');
const {ApiError} = require('./errors');
const {attendanceConfiguration} = require('../../../functions/academic_setup');

const SCHOOL_READ_ROLES = new Set(['administrator', 'principal', 'accountant']);

function camelDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function requireSchoolBranchReader(caller, branchId) {
  if (!caller) {
    throw new ApiError('permission-denied', 'The signed-in user is not provisioned in Vidya Nexus.');
  }
  if (isPlatformRole(caller.role)) {
    throw new ApiError('permission-denied', 'Platform users cannot access school operational data.');
  }
  const role = normalizeRole(caller.role);
  if (!SCHOOL_READ_ROLES.has(role)) {
    throw new ApiError('permission-denied', 'This role cannot access school setup data.');
  }
  if (!caller.branch_id || String(caller.branch_id) !== String(branchId)) {
    throw new ApiError('permission-denied', 'Access denied: this record belongs to another branch.');
  }
  return caller;
}

async function requireBranchReadAccess(client, auth, branchId) {
  const caller = await loadCallerContext(client, auth);
  return requireSchoolBranchReader(caller, branchId);
}

function mapUser(row) {
  return {
    id: row.id,
    firebaseUid: row.firebase_uid ?? null,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    branchId: row.branch_id,
    organizationId: row.organization_id,
    requiresPasswordSetup: Boolean(row.requires_password_setup),
    passwordResetRequired: Boolean(row.password_reset_required),
    teacherSubjectAssignments: row.teacher_subject_assignments ?? [],
  };
}

function mapClass(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    grade: row.grade,
    section: row.section,
    classTeacherId: row.class_teacher_id,
    academicYearId: row.academic_year_id,
    classTeacher: row.class_teacher_id ? {
      id: row.class_teacher_id,
      name: row.class_teacher_name,
      role: row.class_teacher_role,
    } : null,
  };
}

function mapClassSubject(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    classId: row.class_id,
    subjectName: row.subject_name,
    teacherId: row.teacher_id,
    isActive: Boolean(row.is_active),
    schoolClass: row.class_id ? {
      id: row.class_id,
      grade: row.grade,
      section: row.section,
      academicYearId: row.academic_year_id,
    } : null,
    teacher: row.teacher_id ? {
      id: row.teacher_id,
      name: row.teacher_name,
      role: row.teacher_role,
    } : null,
  };
}

function mapStudent(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    classId: row.class_id,
    parentId: row.parent_id,
    name: row.name,
    dob: camelDate(row.dob),
    gender: row.gender,
    category: row.category,
    admissionNumber: row.admission_number,
    fatherName: row.father_name,
    motherName: row.mother_name,
    parentPhone: row.parent_phone,
    parentEmail: row.parent_email,
    aadhaarNumber: row.aadhaar_number,
    religion: row.religion,
    transferCertificateId: row.transfer_certificate_id,
    previousSchool: row.previous_school,
    parentHighestQualification: row.parent_highest_qualification,
    status: row.status,
    exitDate: camelDate(row.exit_date),
    exitReason: row.exit_reason,
    exitAcademicYear: row.exit_academic_year_id ? {
      id: row.exit_academic_year_id,
      name: row.exit_academic_year_name,
    } : null,
    schoolClass: row.class_id ? {
      id: row.class_id,
      grade: row.grade,
      section: row.section,
      academicYearId: row.academic_year_id,
    } : null,
    parent: row.parent_id ? {
      id: row.parent_id,
      name: row.parent_name,
      email: row.parent_email_user,
      phone: row.parent_phone_user,
      role: row.parent_role,
    } : null,
  };
}

function mapStudentLanguageSelection(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    languageOptionId: row.language_option_id,
    classSubjectId: row.class_subject_id,
    languageSlot: row.language_slot,
    languageOption: row.language_option_id ? {
      id: row.language_option_id,
      name: row.language_option_name,
      code: row.language_option_code,
    } : null,
    classSubject: row.class_subject_id ? {
      id: row.class_subject_id,
      subjectName: row.class_subject_name,
      teacherId: row.class_subject_teacher_id,
    } : null,
    student: {
      id: row.student_id,
      name: row.student_name,
      classId: row.student_class_id,
      schoolClass: row.student_class_id ? {
        id: row.student_class_id,
        grade: row.student_grade,
        section: row.student_section,
        academicYearId: row.student_academic_year_id,
      } : null,
    },
  };
}

function mapAcademicRecord(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    academicYearId: row.academic_year_id,
    fromClassId: row.from_class_id,
    classId: row.class_id,
    action: row.action,
    status: row.status,
    actionDate: camelDate(row.action_date),
    notes: row.notes,
    student: {
      id: row.student_id,
      name: row.student_name,
      dob: camelDate(row.student_dob),
      status: row.student_status,
      exitDate: camelDate(row.student_exit_date),
      exitReason: row.student_exit_reason,
      parent: row.parent_id ? {
        id: row.parent_id,
        name: row.parent_name,
        email: row.parent_email,
        phone: row.parent_phone,
      } : null,
    },
    academicYear: {
      id: row.academic_year_id,
      name: row.academic_year_name,
    },
    schoolClass: row.class_id ? {
      id: row.class_id,
      grade: row.class_grade,
      section: row.class_section,
      academicYearId: row.class_academic_year_id,
    } : null,
    previousClass: row.from_class_id ? {
      id: row.from_class_id,
      grade: row.previous_grade,
      section: row.previous_section,
      academicYearId: row.previous_academic_year_id,
    } : null,
    creator: row.created_by ? {
      id: row.created_by,
      name: row.creator_name,
    } : null,
  };
}

async function getBranchStaffData(client, branchId) {
  const usersResult = await client.query(
    `
      select
        u.id,
        u.firebase_uid,
        u.organization_id,
        u.branch_id,
        u.name,
        u.email,
        u.phone,
        u.role,
        u.requires_password_setup,
        u.password_reset_required,
        coalesce(
          json_agg(
            json_build_object(
              'id', tsa.id,
              'subjectId', tsa.subject_id,
              'subject', json_build_object('id', sub.id, 'name', sub.name)
            )
            order by sub.name
          ) filter (where tsa.id is not null),
          '[]'::json
        ) as teacher_subject_assignments
      from users u
      left join teacher_subject_assignments tsa
        on tsa.teacher_id = u.id
       and tsa.branch_id = $1::uuid
      left join subjects sub
        on sub.id = tsa.subject_id
      where u.branch_id = $1::uuid
        and u.is_active = true
      group by u.id
      order by u.name asc
    `,
    [branchId],
  );

  const staffResult = await client.query(
    `
      select
        s.id,
        s.user_id,
        s.designation,
        s.is_class_teacher,
        u.id as user_id,
        u.name,
        u.email,
        u.phone,
        u.role
      from staff s
      join users u on u.id = s.user_id
      where s.branch_id = $1::uuid
        and u.is_active = true
      order by u.name asc
    `,
    [branchId],
  );

  const users = usersResult.rows.map(mapUser);
  return {
    users,
    staffMembers: staffResult.rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      designation: row.designation,
      isClassTeacher: Boolean(row.is_class_teacher),
      user: {
        id: row.user_id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        role: row.role,
      },
    })),
  };
}

async function getBranchStudentsData(client, branchId, limit = 100, offset = 0) {
  const rowLimit = Math.max(1, Math.min(Number(limit) || 100, 2000));
  const rowOffset = Math.max(0, Number(offset) || 0);
  const [students, selections] = await Promise.all([
    client.query(
      `
        select
          s.id,
          s.organization_id,
          s.branch_id,
          s.class_id,
          s.parent_id,
          s.name,
          s.dob,
          s.gender,
          s.category,
          s.admission_number,
          s.father_name,
          s.mother_name,
          s.parent_phone,
          s.parent_email,
          s.aadhaar_number,
          s.religion,
          s.transfer_certificate_id,
          s.previous_school,
          s.parent_highest_qualification,
          s.status,
          s.exit_date,
          s.exit_reason,
          s.exit_academic_year_id,
          exit_ay.name as exit_academic_year_name,
          c.grade,
          c.section,
          c.academic_year_id,
          p.name as parent_name,
          p.email as parent_email_user,
          p.phone as parent_phone_user,
          p.role as parent_role
        from students s
        join classes c on c.id = s.class_id
        left join academic_years exit_ay on exit_ay.id = s.exit_academic_year_id
        left join users p on p.id = s.parent_id
        where s.branch_id = $1::uuid
        order by s.name asc
        limit $2 offset $3
      `,
      [branchId, rowLimit, rowOffset],
    ),
    client.query(
      `
        select
          sls.id,
          sls.student_id,
          sls.language_option_id,
          sls.class_subject_id,
          sls.language_slot,
          lo.name as language_option_name,
          lo.code as language_option_code,
          cs.subject_name as class_subject_name,
          cs.teacher_id as class_subject_teacher_id,
          s.name as student_name,
          s.class_id as student_class_id,
          c.grade as student_grade,
          c.section as student_section,
          c.academic_year_id as student_academic_year_id
        from student_language_selections sls
        join students s on s.id = sls.student_id
        join classes c on c.id = s.class_id
        join language_options lo on lo.id = sls.language_option_id
        left join class_subjects cs on cs.id = sls.class_subject_id
        where s.branch_id = $1::uuid
        order by s.name asc, sls.language_slot asc
        limit 2000
      `,
      [branchId],
    ),
  ]);

  return {
    students: students.rows.map(mapStudent),
    studentLanguageSelections: selections.rows.map(mapStudentLanguageSelection),
  };
}

async function getBranchSubjectsData(client, branchId) {
  const result = await client.query(
    `
      select id, organization_id, branch_id, name, is_active
      from subjects
      where branch_id = $1::uuid
        and is_active = true
      order by name asc
      limit 2000
    `,
    [branchId],
  );
  return {
    subjects: result.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      name: row.name,
      isActive: Boolean(row.is_active),
    })),
  };
}

async function getPrincipalSetupData(client, branchId, limit = 300, offset = 0) {
  const classLimit = Math.max(1, Math.min(Number(limit) || 300, 1000));
  const classOffset = Math.max(0, Number(offset) || 0);

  const [
    academicYears,
    classes,
    subjects,
    classSubjects,
    teacherSubjectAssignments,
    teacherClassAssignments,
    teacherSubjects,
    schoolSyllabusConfigs,
    languageOptions,
    gradeLanguageRules,
    gradeLanguageRuleOptions,
    studentLanguageSelections,
  ] = await Promise.all([
    client.query(
      `
        select id, organization_id, branch_id, name, start_date, end_date, is_active, attendance_mode
        from academic_years
        where branch_id = $1::uuid
        order by start_date desc
        limit 10
      `,
      [branchId],
    ),
    client.query(
      `
        select c.id, c.organization_id, c.branch_id, c.grade, c.section, c.class_teacher_id,
               c.academic_year_id, u.name as class_teacher_name, u.role as class_teacher_role
        from classes c
        left join users u on u.id = c.class_teacher_id
        where c.branch_id = $1::uuid
        order by c.grade asc, c.section asc
        limit $2 offset $3
      `,
      [branchId, classLimit, classOffset],
    ),
    client.query(
      `
        select id, organization_id, branch_id, name, is_active
        from subjects
        where branch_id = $1::uuid
          and is_active = true
        order by name asc
        limit 100
      `,
      [branchId],
    ),
    client.query(
      `
        select cs.id, cs.organization_id, cs.branch_id, cs.class_id, cs.subject_name,
               cs.teacher_id, cs.is_active, c.grade, c.section, c.academic_year_id,
               u.name as teacher_name, u.role as teacher_role
        from class_subjects cs
        join classes c on c.id = cs.class_id
        left join users u on u.id = cs.teacher_id
        where c.branch_id = $1::uuid
          and cs.is_active = true
        order by c.grade asc, c.section asc, cs.subject_name asc
        limit 800
      `,
      [branchId],
    ),
    client.query(
      `
        select tsa.id, tsa.teacher_id, tsa.subject_id,
               u.name as teacher_name, u.role as teacher_role,
               s.name as subject_name
        from teacher_subject_assignments tsa
        join users u on u.id = tsa.teacher_id
        join subjects s on s.id = tsa.subject_id
        where tsa.branch_id = $1::uuid
        order by u.name asc, s.name asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select tca.id, tca.teacher_id, tca.class_id,
               u.name as teacher_name, u.role as teacher_role,
               c.grade, c.section, c.academic_year_id
        from teacher_class_assignments tca
        join users u on u.id = tca.teacher_id
        join classes c on c.id = tca.class_id
        where tca.branch_id = $1::uuid
        order by u.name asc, c.grade asc, c.section asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select ts.id, ts.teacher_id, ts.class_id, ts.class_subject_id, ts.subject_name,
               u.name as teacher_name, u.role as teacher_role,
               cs.subject_name as class_subject_name, cs.teacher_id as class_subject_teacher_id,
               c.grade, c.section, c.academic_year_id
        from teacher_subjects ts
        join users u on u.id = ts.teacher_id
        join classes c on c.id = ts.class_id
        left join class_subjects cs on cs.id = ts.class_subject_id
        where ts.branch_id = $1::uuid
        order by u.name asc, c.grade asc, c.section asc, ts.subject_name asc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select sc.id, sc.organization_id, sc.branch_id, sc.syllabus_id, sc.academic_year_id,
               sb.name as syllabus_name, sb.description as syllabus_description
        from school_syllabus_config sc
        join syllabus_boards sb on sb.id = sc.syllabus_id
        where sc.branch_id = $1::uuid
        order by sc.academic_year_id asc
        limit 20
      `,
      [branchId],
    ),
    client.query(
      `
        select id, organization_id, branch_id, name, code, display_order, is_active, created_at
        from language_options
        where branch_id = $1::uuid
          and is_active = true
        order by display_order asc, name asc
        limit 100
      `,
      [branchId],
    ),
    client.query(
      `
        select id, organization_id, branch_id, grade, student_choice_enabled,
               first_language_required, second_language_required,
               third_language_enabled, third_language_required, created_at, updated_at
        from grade_language_rules
        where branch_id = $1::uuid
        order by grade asc
        limit 30
      `,
      [branchId],
    ),
    client.query(
      `
        select gro.id, gro.organization_id, gro.branch_id, gro.grade_language_rule_id,
               gro.language_option_id, gro.language_slot, gro.is_default,
               gr.grade,
               lo.name as language_option_name,
               lo.code as language_option_code
        from grade_language_rule_options gro
        join grade_language_rules gr on gr.id = gro.grade_language_rule_id
        join language_options lo on lo.id = gro.language_option_id
        where gro.branch_id = $1::uuid
        order by gr.grade asc, gro.language_slot asc, lo.name asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select
          sls.id,
          sls.student_id,
          sls.language_option_id,
          sls.class_subject_id,
          sls.language_slot,
          lo.name as language_option_name,
          lo.code as language_option_code,
          cs.subject_name as class_subject_name,
          cs.teacher_id as class_subject_teacher_id,
          s.name as student_name,
          s.class_id as student_class_id,
          c.grade as student_grade,
          c.section as student_section,
          c.academic_year_id as student_academic_year_id
        from student_language_selections sls
        join students s on s.id = sls.student_id
        join classes c on c.id = s.class_id
        join language_options lo on lo.id = sls.language_option_id
        left join class_subjects cs on cs.id = sls.class_subject_id
        where s.branch_id = $1::uuid
        order by s.name asc, sls.language_slot asc
        limit 2000
      `,
      [branchId],
    ),
  ]);

  return {
    academicYears: academicYears.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      name: row.name,
      startDate: camelDate(row.start_date),
      endDate: camelDate(row.end_date),
      isActive: Boolean(row.is_active),
      attendanceMode: row.attendance_mode,
    })),
    classes: classes.rows.map(mapClass),
    subjects: subjects.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      name: row.name,
      isActive: Boolean(row.is_active),
    })),
    classSubjects: classSubjects.rows.map(mapClassSubject),
    teacherSubjectAssignments: teacherSubjectAssignments.rows.map((row) => ({
      id: row.id,
      teacherId: row.teacher_id,
      subjectId: row.subject_id,
      teacher: {id: row.teacher_id, name: row.teacher_name, role: row.teacher_role},
      subject: {id: row.subject_id, name: row.subject_name},
    })),
    teacherClassAssignments: teacherClassAssignments.rows.map((row) => ({
      id: row.id,
      teacherId: row.teacher_id,
      classId: row.class_id,
      teacher: {id: row.teacher_id, name: row.teacher_name, role: row.teacher_role},
      schoolClass: {
        id: row.class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.academic_year_id,
      },
    })),
    teacherSubjects: teacherSubjects.rows.map((row) => ({
      id: row.id,
      teacherId: row.teacher_id,
      classId: row.class_id,
      classSubjectId: row.class_subject_id,
      subjectName: row.subject_name,
      teacher: {id: row.teacher_id, name: row.teacher_name, role: row.teacher_role},
      classSubject: row.class_subject_id ? {
        id: row.class_subject_id,
        subjectName: row.class_subject_name,
        teacherId: row.class_subject_teacher_id,
      } : null,
      schoolClass: {
        id: row.class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.academic_year_id,
      },
    })),
    schoolSyllabusConfigs: schoolSyllabusConfigs.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      syllabusId: row.syllabus_id,
      academicYearId: row.academic_year_id,
      syllabus: {
        id: row.syllabus_id,
        name: row.syllabus_name,
        description: row.syllabus_description,
      },
    })),
    languageOptions: languageOptions.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      name: row.name,
      code: row.code,
      displayOrder: row.display_order,
      isActive: Boolean(row.is_active),
      createdAt: row.created_at,
    })),
    gradeLanguageRules: gradeLanguageRules.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      grade: row.grade,
      studentChoiceEnabled: Boolean(row.student_choice_enabled),
      firstLanguageRequired: Boolean(row.first_language_required),
      secondLanguageRequired: Boolean(row.second_language_required),
      thirdLanguageEnabled: Boolean(row.third_language_enabled),
      thirdLanguageRequired: Boolean(row.third_language_required),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    })),
    gradeLanguageRuleOptions: gradeLanguageRuleOptions.rows.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      gradeLanguageRuleId: row.grade_language_rule_id,
      languageOptionId: row.language_option_id,
      languageSlot: row.language_slot,
      isDefault: Boolean(row.is_default),
      gradeLanguageRule: {
        id: row.grade_language_rule_id,
        grade: row.grade,
      },
      languageOption: {
        id: row.language_option_id,
        name: row.language_option_name,
        code: row.language_option_code,
      },
    })),
    studentLanguageSelections: studentLanguageSelections.rows.map(mapStudentLanguageSelection),
  };
}

async function getStudentPromotionWorkspaceData(client, branchId, sourceAcademicYearId, limit = 200, offset = 0) {
  if (!sourceAcademicYearId) {
    throw new ApiError('invalid-argument', 'sourceAcademicYearId is required.');
  }
  const rowLimit = Math.max(1, Math.min(Number(limit) || 200, 1000));
  const rowOffset = Math.max(0, Number(offset) || 0);
  const [setup, students, records] = await Promise.all([
    getPrincipalSetupData(client, branchId),
    client.query(
      `
        with academic_balances as (
          select student_id, coalesce(sum(amount_delta), 0) as outstanding_academic_balance
          from fee_ledger_entries
          where branch_id = $1::uuid
            and academic_year_id = $2::uuid
            and fee_category = 'ACADEMIC'
          group by student_id
        )
        select
          s.id,
          s.organization_id,
          s.branch_id,
          s.class_id,
          s.parent_id,
          s.name,
          s.dob,
          s.gender,
          s.category,
          s.admission_number,
          s.father_name,
          s.mother_name,
          s.parent_phone,
          s.parent_email,
          s.aadhaar_number,
          s.religion,
          s.transfer_certificate_id,
          s.previous_school,
          s.parent_highest_qualification,
          s.status,
          s.exit_date,
          s.exit_reason,
          s.exit_academic_year_id,
          exit_ay.name as exit_academic_year_name,
          c.grade,
          c.section,
          c.academic_year_id,
          p.name as parent_name,
          p.email as parent_email_user,
          p.phone as parent_phone_user,
          p.role as parent_role,
          coalesce(ab.outstanding_academic_balance, 0) as outstanding_academic_balance
        from students s
        join classes c on c.id = s.class_id
        left join academic_years exit_ay on exit_ay.id = s.exit_academic_year_id
        left join users p on p.id = s.parent_id
        left join academic_balances ab on ab.student_id = s.id
        where s.branch_id = $1::uuid
          and s.status = 'active'
          and c.academic_year_id = $2::uuid
        order by c.grade asc, c.section asc, s.name asc
        limit $3 offset $4
      `,
      [branchId, sourceAcademicYearId, rowLimit, rowOffset],
    ),
    client.query(
      `
        select
          sar.id,
          sar.student_id,
          sar.academic_year_id,
          sar.from_class_id,
          sar.class_id,
          sar.action,
          sar.status,
          sar.action_date,
          sar.notes,
          sar.created_by,
          s.name as student_name,
          s.dob as student_dob,
          s.status as student_status,
          s.exit_date as student_exit_date,
          s.exit_reason as student_exit_reason,
          p.id as parent_id,
          p.name as parent_name,
          p.email as parent_email,
          p.phone as parent_phone,
          ay.name as academic_year_name,
          c.grade as class_grade,
          c.section as class_section,
          c.academic_year_id as class_academic_year_id,
          pc.grade as previous_grade,
          pc.section as previous_section,
          pc.academic_year_id as previous_academic_year_id,
          creator.name as creator_name
        from student_academic_records sar
        join students s on s.id = sar.student_id
        join academic_years ay on ay.id = sar.academic_year_id
        left join users p on p.id = s.parent_id
        left join classes c on c.id = sar.class_id
        left join classes pc on pc.id = sar.from_class_id
        left join users creator on creator.id = sar.created_by
        where sar.branch_id = $1::uuid
          and pc.academic_year_id = $2::uuid
        order by sar.action_date desc
        limit 300
      `,
      [branchId, sourceAcademicYearId],
    ),
  ]);

  return {
    academicYears: setup.academicYears,
    classes: setup.classes,
    students: students.rows.map((row) => {
      const mapped = mapStudent(row);
      const outstandingAcademicBalance = Number(row.outstanding_academic_balance ?? 0);
      return {
        ...mapped,
        outstandingAcademicBalance,
        promotionBlockedReason: outstandingAcademicBalance > 0 ? 'Outstanding Academic fees must be cleared before promotion.' : null,
      };
    }),
    studentAcademicRecords: records.rows.map(mapAcademicRecord),
  };
}

async function getStudentExitRecordsData(client, branchId, academicYearId, status, limit = 200, offset = 0) {
  if (!academicYearId) {
    throw new ApiError('invalid-argument', 'academicYearId is required.');
  }
  const normalizedStatus = String(status ?? '').toLowerCase();
  if (!['transferred', 'passout'].includes(normalizedStatus)) {
    throw new ApiError('invalid-argument', 'status must be transferred or passout.');
  }
  const rowLimit = Math.max(1, Math.min(Number(limit) || 200, 1000));
  const rowOffset = Math.max(0, Number(offset) || 0);
  const result = await client.query(
    `
      select
        sar.id,
        sar.student_id,
        sar.academic_year_id,
        sar.from_class_id,
        sar.class_id,
        sar.action,
        sar.status,
        sar.action_date,
        sar.notes,
        sar.created_by,
        s.name as student_name,
        s.dob as student_dob,
        s.status as student_status,
        s.exit_date as student_exit_date,
        s.exit_reason as student_exit_reason,
        p.id as parent_id,
        p.name as parent_name,
        p.email as parent_email,
        p.phone as parent_phone,
        ay.name as academic_year_name,
        c.grade as class_grade,
        c.section as class_section,
        c.academic_year_id as class_academic_year_id,
        pc.grade as previous_grade,
        pc.section as previous_section,
        pc.academic_year_id as previous_academic_year_id,
        creator.name as creator_name
      from student_academic_records sar
      join students s on s.id = sar.student_id
      join academic_years ay on ay.id = sar.academic_year_id
      left join users p on p.id = s.parent_id
      left join classes c on c.id = sar.class_id
      left join classes pc on pc.id = sar.from_class_id
      left join users creator on creator.id = sar.created_by
      where sar.branch_id = $1::uuid
        and sar.academic_year_id = $2::uuid
        and sar.status = $3
      order by sar.action_date desc, s.name asc
      limit $4 offset $5
    `,
    [branchId, academicYearId, normalizedStatus, rowLimit, rowOffset],
  );
  return {studentAcademicRecords: result.rows.map(mapAcademicRecord)};
}

async function getSchoolSetupProgressData(client, branchId) {
  const [
    setup,
    staff,
    schoolSyllabusConfigs,
    feeConfigs,
    feeStructures,
    nonAcademicFeeItems,
    students,
    timetable,
    holidays,
    events,
    workingCalendars,
  ] = await Promise.all([
    getPrincipalSetupData(client, branchId),
    getBranchStaffData(client, branchId),
    client.query(
      'select id, academic_year_id, syllabus_id from school_syllabus_config where branch_id = $1::uuid limit 20',
      [branchId],
    ),
    client.query('select id from fee_configs where branch_id = $1::uuid limit 20', [branchId]),
    client.query('select id from fee_structures where branch_id = $1::uuid and is_active = true limit 20', [branchId]),
    client.query('select id from non_academic_fee_items where branch_id = $1::uuid and is_active = true limit 20', [branchId]),
    client.query('select id from students where branch_id = $1::uuid and status = $2 limit 5', [branchId, 'active']),
    client.query("select id from timetable_versions where branch_id = $1::uuid and status='published' and legacy=false limit 20", [branchId]),
    client.query("select id from school_calendar_entries where branch_id=$1 and status='published' and entry_type in ('holiday','half_day') limit 20", [branchId]),
    client.query("select id from school_calendar_entries where branch_id=$1 and status='published' and entry_type not in ('holiday','half_day') limit 20", [branchId]),
    client.query('select academic_year_id as "academicYearId" from working_calendars where branch_id=$1::uuid', [branchId]),
  ]);

  return {
    ...setup,
    users: staff.staffMembers.map((staffMember) => staffMember.user),
    schoolSyllabusConfigs: schoolSyllabusConfigs.rows.map((row) => ({
      id: row.id,
      academicYearId: row.academic_year_id,
      syllabusId: row.syllabus_id,
    })),
    feeConfigs: feeConfigs.rows,
    feeStructures: feeStructures.rows,
    nonAcademicFeeItems: nonAcademicFeeItems.rows,
    students: students.rows,
    timetable: timetable.rows,
    holidays: holidays.rows,
    events: events.rows,
    workingCalendars: workingCalendars.rows,
  };
}

async function getDashboardData(client, branchId) {
  const [years, classes, fees, holidays, events, students] = await Promise.all([
    client.query('select id, name, is_active as "isActive" from academic_years where branch_id = $1::uuid order by start_date desc', [branchId]),
    client.query('select id, academic_year_id as "academicYearId", grade, section from classes where branch_id = $1::uuid', [branchId]),
    client.query('select id, amount, is_active as "isActive" from fee_configs where branch_id = $1::uuid', [branchId]),
    client.query("select e.id,e.title,d.date from school_calendar_entries e join school_calendar_dates d on d.entry_id=e.id where e.branch_id=$1 and e.status='published' and d.is_active and e.entry_type in ('holiday','half_day') order by d.date", [branchId]),
    client.query("select e.id,e.title,d.date as \"eventDate\" from school_calendar_entries e join school_calendar_dates d on d.entry_id=e.id where e.branch_id=$1 and e.status='published' and d.is_active and e.entry_type not in ('holiday','half_day') order by d.date", [branchId]),
    client.query('select class_id as "classId", count(*)::int as count from students where branch_id = $1::uuid group by class_id', [branchId]),
  ]);
  return {
    academicYears: years.rows,
    classes: classes.rows,
    feeConfigs: fees.rows.map((row) => ({...row, amount: Number(row.amount)})),
    holidays: holidays.rows.map((row) => ({...row, date: camelDate(row.date)})),
    events: events.rows.map((row) => ({...row, eventDate: camelDate(row.eventDate)})),
    studentCounts: students.rows,
  };
}

async function getAcademicYearsData(client, branchId) {
  const result = await client.query(`
    select id, organization_id as "organizationId", branch_id as "branchId", name,
      start_date::text as "startDate", end_date::text as "endDate", is_active as "isActive",
      attendance_mode as "attendanceMode"
    from academic_years where branch_id = $1::uuid order by start_date desc, id
  `, [branchId]);
  return {years: result.rows.map((row) => ({
    ...row, startDate: camelDate(row.startDate), endDate: camelDate(row.endDate),
  }))};
}

async function getAcademicSetupData(client, branchId) {
  const years = await getAcademicYearsData(client, branchId);
  const classes = await client.query(`select id, organization_id as "organizationId", branch_id as "branchId",
    academic_year_id as "academicYearId", grade, section, class_teacher_id as "classTeacherId"
    from classes where branch_id = $1::uuid order by grade, section, id`, [branchId]);
  const subjects = await client.query(`select cs.id, cs.class_id as "classId", cs.subject_name as "subjectName",
    cs.teacher_id as "teacherId", cs.is_active as "isActive"
    from class_subjects cs join classes c on c.id = cs.class_id
    where c.branch_id = $1::uuid and cs.is_active = true order by cs.subject_name, cs.id`, [branchId]);
  const configs = await client.query(`select id, organization_id as "organizationId", branch_id as "branchId",
    academic_year_id as "academicYearId", syllabus_id as "syllabusId"
    from school_syllabus_config where branch_id = $1::uuid`, [branchId]);
  const options = await client.query(`select id, organization_id as "organizationId", branch_id as "branchId",
    name, code, display_order as "displayOrder", is_active as "isActive"
    from language_options where branch_id = $1::uuid and is_active = true order by display_order, name`, [branchId]);
  const rules = await client.query(`select id, organization_id as "organizationId", branch_id as "branchId", grade,
    student_choice_enabled as "studentChoiceEnabled", first_language_required as "firstLanguageRequired",
    second_language_required as "secondLanguageRequired", third_language_enabled as "thirdLanguageEnabled",
    third_language_required as "thirdLanguageRequired", created_at as "createdAt", updated_at as "updatedAt"
    from grade_language_rules where branch_id = $1::uuid`, [branchId]);
  const ruleOptions = await client.query(`select o.id, o.grade_language_rule_id as "gradeLanguageRuleId",
    o.language_option_id as "languageOptionId", o.language_slot as "languageSlot", o.is_default as "isDefault",
    json_build_object('id', r.id, 'grade', r.grade) as "gradeLanguageRule",
    json_build_object('id', l.id, 'name', l.name, 'code', l.code) as "languageOption"
    from grade_language_rule_options o join grade_language_rules r on r.id = o.grade_language_rule_id
    join language_options l on l.id = o.language_option_id
    where r.branch_id = $1::uuid and l.branch_id = $1::uuid`, [branchId]);
  return {...years, classes: classes.rows, classSubjects: subjects.rows, syllabusConfigurations: configs.rows,
    languageOptions: options.rows, languageRules: rules.rows, languageRuleOptions: ruleOptions.rows};
}

function schoolRoutes(app) {
  app.get('/api/school/branches/:branchId/academic-setup', verifyAccessToken, async (req, res, next) => {
    try {
      res.json(await withClient(async client => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getAcademicSetupData(client, req.params.branchId);
      }));
    } catch (error) { next(error); }
  });
  app.get('/api/school/branches/:branchId/academic-years/:yearId/attendance-mode', verifyAccessToken, async (req, res, next) => {
    try {
      res.json(await withClient(async client => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        const status = await attendanceConfiguration(client, req.params.yearId);
        if (!status) throw new ApiError('not-found', 'Academic year not found.');
        if (status.branchId !== req.params.branchId) throw new ApiError('permission-denied', 'Academic year belongs to another branch.');
        return status;
      }));
    } catch (error) { next(error); }
  });
  app.get('/api/school/branches/:branchId/academic-years', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getAcademicYearsData(client, req.params.branchId);
      });
      res.json(result);
    } catch (error) { next(error); }
  });
  app.get('/api/school/branches/:branchId/dashboard', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getDashboardData(client, req.params.branchId);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
  app.get('/api/school/branches/:branchId/staff', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getBranchStaffData(client, req.params.branchId);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/subjects', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getBranchSubjectsData(client, req.params.branchId);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/setup', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getPrincipalSetupData(client, req.params.branchId, req.query.limit, req.query.offset);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/setup-progress', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getSchoolSetupProgressData(client, req.params.branchId);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/students', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getBranchStudentsData(client, req.params.branchId, req.query.limit, req.query.offset);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/student-promotion-workspace', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getStudentPromotionWorkspaceData(
          client,
          req.params.branchId,
          req.query.sourceAcademicYearId,
          req.query.limit,
          req.query.offset,
        );
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/student-exit-records', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireBranchReadAccess(client, req.auth, req.params.branchId);
        return getStudentExitRecordsData(
          client,
          req.params.branchId,
          req.query.academicYearId,
          req.query.status,
          req.query.limit,
          req.query.offset,
        );
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
}

module.exports = {
  schoolRoutes,
  requireSchoolBranchReader,
  getBranchStaffData,
  getBranchStudentsData,
  getBranchSubjectsData,
  getPrincipalSetupData,
  getStudentPromotionWorkspaceData,
  getStudentExitRecordsData,
  getSchoolSetupProgressData,
  getDashboardData,
  getAcademicYearsData,
  getAcademicSetupData,
};
