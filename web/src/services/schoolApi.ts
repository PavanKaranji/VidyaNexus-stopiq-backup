import { notifySetupChanged } from '../hooks/useSetupRefresh';
import {
  guardedMutation,
  guardedCommand,
  neonApi,
  requestServerPasswordSetup,
} from './neonApi';

export type AcademicYearRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  name: string;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  attendanceMode?: string | null;
};

export type ClassRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  grade: number;
  section: string;
  classTeacherId?: string | null;
  academicYearId: string;
  classTeacher?: {id: string; name: string; role?: string | null} | null;
};

export type ClassSubjectRecord = {
  id: string;
  organizationId?: string | null;
  branchId?: string | null;
  classId: string;
  subjectName: string;
  teacherId?: string | null;
  isActive: boolean;
  schoolClass?: {id: string; grade: number; section: string; academicYearId: string} | null;
  class?: {id: string; grade: number; section: string; academicYearId: string} | null;
  teacher?: {id: string; name: string; role: string} | null;
};

export type LanguageOptionRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  name: string;
  code?: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt?: string | null;
};

export type GradeLanguageRuleRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  grade: number;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GradeLanguageRuleOptionRecord = {
  id: string;
  organizationId?: string;
  branchId?: string;
  gradeLanguageRuleId: string;
  languageOptionId: string;
  languageSlot: string;
  isDefault: boolean;
  gradeLanguageRule: {id: string; grade: number};
  languageOption: {id: string; name: string; code?: string | null};
};

export type StudentLanguageSelectionRecord = {
  id: string;
  studentId: string;
  languageOptionId: string;
  classSubjectId?: string | null;
  languageSlot: string;
  languageOption?: {id: string; name: string; code?: string | null} | null;
  classSubject?: {id: string; subjectName: string; teacherId?: string | null} | null;
  student: {
    id: string;
    name: string;
    classId: string;
    schoolClass?: {id: string; grade: number; section: string; academicYearId: string} | null;
  };
};

export type SchoolSyllabusConfigRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  syllabusId: string;
  academicYearId: string;
  syllabus: {id: string; name: string; description?: string | null};
};

export type StudentRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  classId: string;
  parentId?: string | null;
  name: string;
  dob?: string | null;
  gender?: string | null;
  category?: string | null;
  admissionNumber?: string | null;
  fatherName?: string | null;
  motherName?: string | null;
  parentPhone?: string | null;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string | null;
  status: string;
  exitDate?: string | null;
  exitReason?: string | null;
  exitAcademicYear?: {id: string; name: string} | null;
  schoolClass?: {id: string; grade: number; section: string; academicYearId: string} | null;
  class?: {id: string; grade: number; section: string; academicYearId: string} | null;
  parent?: {id: string; name: string; email?: string | null; phone?: string | null; role?: string | null} | null;
};

export type PromotionStudentRecord = StudentRecord & {
  outstandingAcademicBalance: number;
  promotionBlockedReason?: string | null;
};

export type StudentAcademicRecord = {
  id: string;
  studentId: string;
  academicYearId: string;
  fromClassId?: string | null;
  classId?: string | null;
  action: string;
  status: string;
  actionDate: string;
  notes?: string | null;
  student: {
    id: string;
    name: string;
    dob?: string | null;
    status?: string | null;
    exitDate?: string | null;
    exitReason?: string | null;
    parent?: {id: string; name: string; email?: string | null; phone?: string | null} | null;
  };
  academicYear: {id: string; name: string};
  schoolClass?: {id: string; grade: number; section: string; academicYearId: string} | null;
  class?: {id: string; grade: number; section: string; academicYearId: string} | null;
  previousClass?: {id: string; grade: number; section: string; academicYearId: string} | null;
  creator?: {id: string; name: string} | null;
};

export type BranchSubjectRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  name: string;
  isActive: boolean;
};

export type TeacherSubjectAssignmentRecord = {
  id: string;
  teacherId: string;
  subjectId: string;
  teacher: {id: string; name: string; role: string};
  subject: {id: string; name: string};
};

export type TeacherClassAssignmentRecord = {
  id: string;
  teacherId: string;
  classId: string;
  teacher: {id: string; name: string; role: string};
  schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  class?: {id: string; grade: number; section: string; academicYearId: string};
};

export type TeacherSubjectRecord = {
  id: string;
  teacherId: string;
  classId: string;
  classSubjectId?: string | null;
  subjectName: string;
  teacher: {id: string; name: string; role: string};
  classSubject?: {id: string; subjectName: string; teacherId?: string | null} | null;
  schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  class?: {id: string; grade: number; section: string; academicYearId: string};
};

export type StaffUserRecord = {
  id: string;
  firebaseUid?: string | null;
  organizationId?: string | null;
  branchId?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  requiresPasswordSetup?: boolean;
  passwordResetRequired?: boolean;
  teacherSubjectAssignments?: TeacherSubjectAssignmentRecord[];
};

export type StaffRecord = {
  id: string;
  userId: string;
  designation: string;
  isClassTeacher: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
  };
};

export type BranchStaffResponse = {
  users: StaffUserRecord[];
  staffMembers: StaffRecord[];
};

export type BranchSubjectsResponse = {
  subjects: BranchSubjectRecord[];
};

export type BranchStudentsResponse = {
  students: StudentRecord[];
  studentLanguageSelections: StudentLanguageSelectionRecord[];
};

export type PrincipalSetupResponse = {
  academicYears: AcademicYearRecord[];
  classes: ClassRecord[];
  subjects: BranchSubjectRecord[];
  classSubjects: ClassSubjectRecord[];
  teacherSubjectAssignments: TeacherSubjectAssignmentRecord[];
  teacherClassAssignments: TeacherClassAssignmentRecord[];
  teacherSubjects: TeacherSubjectRecord[];
  schoolSyllabusConfigs: SchoolSyllabusConfigRecord[];
  languageOptions: LanguageOptionRecord[];
  gradeLanguageRules: GradeLanguageRuleRecord[];
  gradeLanguageRuleOptions: GradeLanguageRuleOptionRecord[];
  studentLanguageSelections: StudentLanguageSelectionRecord[];
};

export type StudentPromotionWorkspaceResponse = {
  academicYears: AcademicYearRecord[];
  classes: ClassRecord[];
  students: PromotionStudentRecord[];
  studentAcademicRecords: StudentAcademicRecord[];
};

export type StudentExitRecordsResponse = {
  studentAcademicRecords: StudentAcademicRecord[];
};

export type SetupProgressData = {
  workingCalendars?: Array<{academicYearId: string}>;
  academicYears?: Array<{id: string; name?: string; startDate?: string; endDate?: string; isActive?: boolean; attendanceMode?: string | null}>;
  classes?: Array<{id: string; academicYearId: string; classTeacherId?: string | null}>;
  classSubjects?: Array<{id: string; classId: string; subjectName?: string; teacherId?: string | null}>;
  languageOptions?: unknown[];
  gradeLanguageRules?: unknown[];
  studentLanguageSelections?: unknown[];
  users?: Array<{id?: string; role: string; name?: string}>;
  schoolSyllabusConfigs?: Array<{id?: string; academicYearId: string; syllabusId?: string}>;
  students?: unknown[];
  feeConfigs?: unknown[];
  feeStructures?: unknown[];
  nonAcademicFeeItems?: unknown[];
  timetable?: unknown[];
  holidays?: unknown[];
  events?: unknown[];
};

function withClassAlias<T extends {schoolClass?: unknown}>(entry: T) {
  return {...entry, class: entry.schoolClass};
}

function notifyAfterMutation<T>(promise: Promise<T>) {
  return promise.then((result) => {
    notifySetupChanged();
    return result;
  });
}

export async function getBranchStaff(branchId: string) {
  return neonApi<BranchStaffResponse>(`/api/school/branches/${branchId}/staff`);
}

export async function getBranchSubjects(branchId: string) {
  return neonApi<BranchSubjectsResponse>(`/api/school/branches/${branchId}/subjects`);
}

export async function getBranchStudents(branchId: string, _classId?: string, limit = 100, offset = 0) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });
  const data = await neonApi<BranchStudentsResponse>(`/api/school/branches/${branchId}/students?${params.toString()}`);
  return {
    ...data,
    students: data.students.map(withClassAlias),
    studentLanguageSelections: data.studentLanguageSelections ?? [],
  };
}

export async function getPrincipalSetup(branchId: string, limit = 300, offset = 0) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });
  const data = await neonApi<PrincipalSetupResponse>(`/api/school/branches/${branchId}/setup?${params.toString()}`);
  return {
    ...data,
    classSubjects: data.classSubjects.map(withClassAlias),
    teacherClassAssignments: data.teacherClassAssignments.map(withClassAlias),
    teacherSubjects: data.teacherSubjects.map(withClassAlias),
    studentLanguageSelections: data.studentLanguageSelections ?? [],
  };
}

export async function getSchoolSetupProgress(branchId: string) {
  return neonApi<SetupProgressData>(`/api/school/branches/${branchId}/setup-progress`);
}

export function getAcademicYears(branchId: string) {
  return neonApi<{years: AcademicYearRecord[]}>(`/api/school/branches/${branchId}/academic-years`);
}

export async function createAcademicYear(input: {
  branchId: string; name: string; startDate: string; endDate: string; isActive: boolean;
}) {
  await guardedMutation('CreateAcademicYear', input);
}

export type AcademicSetupWorkspace = {
  years: AcademicYearRecord[];
  classes: ClassRecord[];
  classSubjects: ClassSubjectRecord[];
  syllabusConfigurations: Array<Pick<SchoolSyllabusConfigRecord, 'id' | 'organizationId' | 'branchId' | 'academicYearId' | 'syllabusId'>>;
  languageOptions: LanguageOptionRecord[];
  languageRules: GradeLanguageRuleRecord[];
  languageRuleOptions: GradeLanguageRuleOptionRecord[];
};

export type AttendanceModeStatus = {
  academicYearId: string; branchId: string; attendanceMode: 'per_day' | 'per_period' | null;
  canChange: boolean; hasAttendanceData: boolean; dailyAttendanceCount: number; periodAttendanceCount: number;
};

export function getAcademicSetup(branchId: string) {
  return neonApi<AcademicSetupWorkspace>(`/api/school/branches/${branchId}/academic-setup`);
}

export function getAttendanceModeStatus(branchId: string, academicYearId: string) {
  return neonApi<AttendanceModeStatus>(`/api/school/branches/${branchId}/academic-years/${academicYearId}/attendance-mode`);
}

export function setAttendanceMode(academicYearId: string, attendanceMode: 'per_day' | 'per_period') {
  return guardedCommand<AttendanceModeStatus>('SetAttendanceMode', {academicYearId, attendanceMode});
}

export async function createClass(input: {academicYearId: string; grade: number; section: string}) {
  await guardedMutation('CreateClass', input);
}

export async function deleteClass(classId: string) {
  await guardedMutation('DeleteClass', {classId});
}

export function saveSubjectConfiguration(input: {academicYearId: string; syllabusId: string; classSubjectsByClass: Record<string, string[]>}) {
  return guardedCommand<{savedClassCount: number; insertedSubjectCount: number; updatedSubjectCount: number; removedSubjectCount: number; reactivatedSubjectCount: number}>('SaveSubjectConfiguration', input);
}

export async function createUser(data: {
  organizationId?: string | null;
  branchId?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
}) {
  return notifyAfterMutation(guardedMutation<'user_insert'>('CreateUser', {
    organizationId: data.organizationId ?? null,
    branchId: data.branchId ?? null,
    name: data.name,
    email: data.email,
    phone: data.phone ?? null,
    role: data.role,
  }));
}

export async function updateUser(data: {
  userId: string;
  name: string;
  phone?: string | null;
  role: string;
}) {
  return notifyAfterMutation(guardedMutation<'user_update'>('UpdateUser', {
    userId: data.userId,
    name: data.name,
    phone: data.phone ?? null,
    role: data.role,
  }));
}

export async function deactivateUser(userId: string) {
  return notifyAfterMutation(guardedMutation<'user_update'>('DeactivateUser', {userId}));
}

export async function markUserPasswordSetupRequired(userId: string) {
  await notifyAfterMutation(guardedMutation<'user_update'>('MarkUserPasswordSetupRequired', {userId}));
  return {userId, requiresPasswordSetup: true};
}

export async function requestStaffPasswordSetup(email: string) {
  return requestServerPasswordSetup(email);
}

export async function createStaffRecord(userId: string, designation: string, isClassTeacher: boolean) {
  return notifyAfterMutation(guardedMutation<'staffMember_insert'>('CreateStaffRecord', {
    userId,
    designation,
    isClassTeacher,
  }));
}

export async function createStudent(data: {
  organizationId?: string | null;
  branchId?: string | null;
  classId: string;
  parentId?: string | null;
  name: string;
  dob?: string | null;
  gender?: string | null;
  category?: string | null;
  admissionNumber?: string | null;
  fatherName?: string | null;
  motherName?: string | null;
  parentPhone?: string | null;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'student_insert'>('CreateStudent', {
    classId: data.classId,
    parentId: data.parentId ?? null,
    name: data.name,
    dob: data.dob ?? null,
    gender: data.gender ?? null,
    category: data.category ?? null,
    admissionNumber: data.admissionNumber ?? null,
    fatherName: data.fatherName ?? null,
    motherName: data.motherName ?? null,
    parentPhone: data.parentPhone ?? null,
    parentEmail: data.parentEmail ?? null,
    aadhaarNumber: data.aadhaarNumber ?? null,
    religion: data.religion ?? null,
    transferCertificateId: data.transferCertificateId ?? null,
    previousSchool: data.previousSchool ?? null,
    parentHighestQualification: data.parentHighestQualification ?? null,
  }));
}

export async function updateStudent(data: {
  studentId: string;
  classId: string;
  parentId?: string | null;
  name: string;
  dob?: string | null;
  gender?: string | null;
  category?: string | null;
  admissionNumber?: string | null;
  fatherName?: string | null;
  motherName?: string | null;
  parentPhone?: string | null;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'student_update'>('UpdateStudent', {
    studentId: data.studentId,
    classId: data.classId,
    parentId: data.parentId ?? null,
    name: data.name,
    dob: data.dob ?? null,
    gender: data.gender ?? null,
    category: data.category ?? null,
    admissionNumber: data.admissionNumber ?? null,
    fatherName: data.fatherName ?? null,
    motherName: data.motherName ?? null,
    parentPhone: data.parentPhone ?? null,
    parentEmail: data.parentEmail ?? null,
    aadhaarNumber: data.aadhaarNumber ?? null,
    religion: data.religion ?? null,
    transferCertificateId: data.transferCertificateId ?? null,
    previousSchool: data.previousSchool ?? null,
    parentHighestQualification: data.parentHighestQualification ?? null,
  }));
}

export async function createStudentLanguageSelection(data: {
  studentId: string;
  languageOptionId: string;
  languageSlot: string;
  classSubjectId?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'studentLanguageSelection_insert'>('CreateStudentLanguageSelection', {
    studentId: data.studentId,
    languageOptionId: data.languageOptionId,
    languageSlot: data.languageSlot,
    classSubjectId: data.classSubjectId ?? null,
  }));
}

export async function updateStudentLanguageSelection(data: {
  studentLanguageSelectionId: string;
  languageOptionId: string;
  classSubjectId?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'studentLanguageSelection_update'>('UpdateStudentLanguageSelection', {
    studentLanguageSelectionId: data.studentLanguageSelectionId,
    languageOptionId: data.languageOptionId,
    classSubjectId: data.classSubjectId ?? null,
  }));
}

export async function deleteStudentLanguageSelection(studentLanguageSelectionId: string) {
  return notifyAfterMutation(guardedMutation<'studentLanguageSelection_delete'>(
    'DeleteStudentLanguageSelection',
    {studentLanguageSelectionId},
  ));
}

export async function createLanguageOption(data: {
  organizationId?: string | null;
  branchId: string;
  name: string;
  code?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'languageOption_insert'>('CreateLanguageOption', {
    branchId: data.branchId,
    name: data.name,
    code: data.code ?? null,
    displayOrder: data.displayOrder ?? 0,
    isActive: data.isActive ?? true,
  }));
}

export async function createGradeLanguageRule(data: {
  organizationId?: string | null;
  branchId: string;
  grade: number;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'gradeLanguageRule_insert'>('CreateGradeLanguageRule', data));
}

export async function updateGradeLanguageRule(data: {
  gradeLanguageRuleId: string;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'gradeLanguageRule_update'>('UpdateGradeLanguageRule', data));
}

export async function createGradeLanguageRuleOption(data: {
  gradeLanguageRuleId: string;
  languageOptionId: string;
  languageSlot: string;
  isDefault?: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'gradeLanguageRuleOption_insert'>('CreateGradeLanguageRuleOption', {
    gradeLanguageRuleId: data.gradeLanguageRuleId,
    languageOptionId: data.languageOptionId,
    languageSlot: data.languageSlot,
    isDefault: data.isDefault ?? false,
  }));
}

export async function deleteGradeLanguageRuleOption(gradeLanguageRuleOptionId: string) {
  return notifyAfterMutation(guardedMutation<'gradeLanguageRuleOption_delete'>(
    'DeleteGradeLanguageRuleOption',
    {gradeLanguageRuleOptionId},
  ));
}

export async function getStudentPromotionWorkspace(
  branchId: string,
  sourceAcademicYearId: string,
  limit = 200,
  offset = 0,
) {
  const params = new URLSearchParams({
    sourceAcademicYearId,
    limit: String(limit),
    offset: String(offset),
  });
  const data = await neonApi<StudentPromotionWorkspaceResponse>(
    `/api/school/branches/${branchId}/student-promotion-workspace?${params.toString()}`,
  );
  return {
    ...data,
    students: data.students.map(withClassAlias),
    studentAcademicRecords: data.studentAcademicRecords.map(withClassAlias),
  };
}

export async function getStudentExitRecords(
  branchId: string,
  academicYearId: string,
  status: 'transferred' | 'passout',
  limit = 200,
  offset = 0,
) {
  const params = new URLSearchParams({
    academicYearId,
    status,
    limit: String(limit),
    offset: String(offset),
  });
  const data = await neonApi<StudentExitRecordsResponse>(
    `/api/school/branches/${branchId}/student-exit-records?${params.toString()}`,
  );
  return {
    ...data,
    studentAcademicRecords: data.studentAcademicRecords.map(withClassAlias),
  };
}

export async function promoteStudent(data: {
  organizationId?: string | null;
  branchId?: string | null;
  studentId: string;
  sourceClassId: string;
  targetClassId: string;
  targetAcademicYearId: string;
  actionDate: string;
  createdBy?: string | null;
  notes?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'student_update'>('PromoteStudent', {
    studentId: data.studentId,
    sourceClassId: data.sourceClassId,
    targetClassId: data.targetClassId,
    targetAcademicYearId: data.targetAcademicYearId,
    actionDate: data.actionDate,
    notes: data.notes ?? null,
  }));
}

export async function transferStudent(data: {
  organizationId?: string | null;
  branchId?: string | null;
  studentId: string;
  sourceClassId: string;
  academicYearId: string;
  actionDate: string;
  createdBy?: string | null;
  notes?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'student_update'>('TransferStudent', {
    studentId: data.studentId,
    sourceClassId: data.sourceClassId,
    academicYearId: data.academicYearId,
    actionDate: data.actionDate,
    notes: data.notes ?? null,
  }));
}

export async function passoutStudent(data: {
  organizationId?: string | null;
  branchId?: string | null;
  studentId: string;
  sourceClassId: string;
  academicYearId: string;
  actionDate: string;
  createdBy?: string | null;
  notes?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'student_update'>('PassoutStudent', {
    studentId: data.studentId,
    sourceClassId: data.sourceClassId,
    academicYearId: data.academicYearId,
    actionDate: data.actionDate,
    notes: data.notes ?? null,
  }));
}

export async function updateStaffRecord(data: {
  staffId: string;
  designation: string;
  isClassTeacher: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'staffMember_update'>('UpdateStaffRecord', data));
}

export async function assignClassTeacher(classId: string, classTeacherId: string | null) {
  return notifyAfterMutation(guardedMutation<'class_update'>('AssignClassTeacher', {
    classId,
    classTeacherId,
  }));
}

export async function assignClassSubjectTeacher(classSubjectId: string, teacherId: string | null) {
  return notifyAfterMutation(guardedMutation<'classSubject_update'>('AssignClassSubjectTeacher', {
    classSubjectId,
    teacherId,
  }));
}

export async function createTeacherSubject(data: {
  teacherId: string;
  classId: string;
  classSubjectId: string;
  subjectName: string;
}) {
  return notifyAfterMutation(guardedMutation<'teacherSubject_insert'>('CreateTeacherSubject', data));
}

export async function createSubject(data: {
  organizationId?: string | null;
  branchId: string;
  name: string;
}) {
  return notifyAfterMutation(guardedMutation<'subject_insert'>('CreateSubject', {
    branchId: data.branchId,
    name: data.name,
  }));
}

export async function assignTeacherSubject(data: {
  organizationId?: string | null;
  branchId?: string | null;
  teacherId: string;
  subjectId: string;
}) {
  return notifyAfterMutation(guardedMutation<'teacherSubjectAssignment_insert'>('AssignTeacherSubject', {
    teacherId: data.teacherId,
    subjectId: data.subjectId,
  }));
}

export async function removeTeacherSubject(id: string) {
  return notifyAfterMutation(guardedMutation<'teacherSubjectAssignment_delete'>('RemoveTeacherSubject', {id}));
}

export async function assignTeacherClass(data: {
  organizationId?: string | null;
  branchId?: string | null;
  teacherId: string;
  classId: string;
}) {
  return notifyAfterMutation(guardedMutation<'teacherClassAssignment_insert'>('AssignTeacherClass', {
    teacherId: data.teacherId,
    classId: data.classId,
  }));
}
