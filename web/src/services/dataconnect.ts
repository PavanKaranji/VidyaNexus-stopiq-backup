/**
 * App-facing Firebase Data Connect API.
 *
 * Keep screen imports stable while delegating to the generated SDK from
 * `firebase dataconnect:sdk:generate`. This removes hand-written operation
 * names from the web app and keeps Firebase Auth + Data Connect as the single
 * web bootstrap path.
 */
import * as generated from '@vidyanexus/dataconnect';
import { executeMutation, executeQuery, mutationRef, QueryFetchPolicy } from 'firebase/data-connect';
import { getFirebaseDataConnect } from './firebase';
import { notifySetupChanged } from '../hooks/useSetupRefresh';

type ArrayItem<T extends readonly unknown[]> = T[number];
type WithSchoolClass<T extends { schoolClass?: unknown }> = Omit<T, 'schoolClass'> & {
  class: T['schoolClass'];
  schoolClass?: T['schoolClass'];
};

const dc = () => getFirebaseDataConnect();

function executeFreshQuery<TData>(query: Parameters<typeof executeQuery>[0]) {
  return executeQuery(query, { fetchPolicy: QueryFetchPolicy.SERVER_ONLY }) as Promise<{ data: TData }>;
}

export const TIMETABLE_CONFIG_SUBJECT = '__VN_TIMETABLE_CONFIG__';
const TIMETABLE_CONFIG_DAY = 0;
const TIMETABLE_CONFIG_PERIOD = 0;
let pendingSetupRefreshTimeout: number | null = null;
let setupRefreshSuppressionDepth = 0;

export type TimetablePeriodSlotConfig = {
  periodNumber: number;
  label: string;
  startTime: string;
  endTime: string;
};

export type TimetableBreakConfig = {
  enabled: boolean;
  label: string;
  startTime: string;
  endTime: string;
  afterPeriodNumber: number;
};

export type TimetableStructureConfig = {
  academicYearId: string;
  grade?: number | null;
  periodSlots: TimetablePeriodSlotConfig[];
  dayPeriodCounts: Record<string, number>;
  shortBreak: TimetableBreakConfig;
  lunchBreak: TimetableBreakConfig;
};

export type TimetableConfigRecord = {
  id: string;
  classId: string;
  academicYearId: string;
  grade: number;
  teacherId: string;
  structure: TimetableStructureConfig;
};

function isTimetableConfigEntry(entry: {
  subject?: string | null;
  dayOfWeek?: number | null;
  periodNumber?: number | null;
}) {
  return (
    entry.subject === TIMETABLE_CONFIG_SUBJECT &&
    entry.dayOfWeek === TIMETABLE_CONFIG_DAY &&
    entry.periodNumber === TIMETABLE_CONFIG_PERIOD
  );
}

function normalizeTimetablePeriodSlotConfig(value: unknown): TimetablePeriodSlotConfig | null {
  if (!value || typeof value !== 'object') return null;
  const slot = value as Partial<TimetablePeriodSlotConfig>;
  const periodNumber = Number(slot.periodNumber);
  if (!Number.isInteger(periodNumber) || periodNumber <= 0) return null;
  return {
    periodNumber,
    label: String(slot.label ?? `Period ${periodNumber}`).trim() || `Period ${periodNumber}`,
    startTime: String(slot.startTime ?? '').trim(),
    endTime: String(slot.endTime ?? '').trim(),
  };
}

function normalizeTimetableBreakConfig(
  value: unknown,
  fallback: { enabled: boolean; label: string; afterPeriodNumber: number },
): TimetableBreakConfig {
  if (!value || typeof value !== 'object') {
    return {
      ...fallback,
      startTime: '',
      endTime: '',
    };
  }

  const config = value as Partial<TimetableBreakConfig>;
  const afterPeriodNumber = Number(config.afterPeriodNumber);
  return {
    enabled: typeof config.enabled === 'boolean' ? config.enabled : fallback.enabled,
    label: String(config.label ?? fallback.label).trim() || fallback.label,
    startTime: String(config.startTime ?? '').trim(),
    endTime: String(config.endTime ?? '').trim(),
    afterPeriodNumber:
      Number.isInteger(afterPeriodNumber) && afterPeriodNumber >= 0
        ? afterPeriodNumber
        : fallback.afterPeriodNumber,
  };
}

function parseTimetableStructureConfig(value: string | null | undefined): TimetableStructureConfig | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as Partial<TimetableStructureConfig>;
    const periodSlots = Array.isArray(parsed.periodSlots)
      ? parsed.periodSlots
          .map(normalizeTimetablePeriodSlotConfig)
          .filter((slot): slot is TimetablePeriodSlotConfig => Boolean(slot))
          .sort((left, right) => left.periodNumber - right.periodNumber)
      : [];
    if (periodSlots.length === 0) return null;

    const rawDayCounts =
      parsed.dayPeriodCounts && typeof parsed.dayPeriodCounts === 'object'
        ? parsed.dayPeriodCounts
        : {};
    const dayPeriodCounts = Object.fromEntries(
      Object.entries(rawDayCounts).map(([key, rawValue]) => {
        const numericValue = Number(rawValue);
        const boundedValue = Number.isFinite(numericValue)
          ? Math.max(1, Math.min(periodSlots.length, Math.floor(numericValue)))
          : periodSlots.length;
        return [key, boundedValue];
      }),
    ) as Record<string, number>;

    return {
      academicYearId: String(parsed.academicYearId ?? '').trim(),
      grade: Number.isInteger(Number(parsed.grade)) ? Number(parsed.grade) : null,
      periodSlots,
      dayPeriodCounts,
      shortBreak: normalizeTimetableBreakConfig(parsed.shortBreak, {
        enabled: true,
        label: 'Short Break',
        afterPeriodNumber: Math.min(2, periodSlots.length),
      }),
      lunchBreak: normalizeTimetableBreakConfig(parsed.lunchBreak, {
        enabled: periodSlots.length >= 4,
        label: 'Lunch Break',
        afterPeriodNumber: Math.min(4, periodSlots.length),
      }),
    };
  } catch {
    return null;
  }
}

function extractTimetableConfigs(
  entries: generated.GetBranchTimetableData['timetable'] | null | undefined,
): TimetableConfigRecord[] {
  const configs = (entries ?? [])
    .filter(isTimetableConfigEntry)
    .map((entry) => {
      const structure = parseTimetableStructureConfig(entry.topic);
      const grade = structure?.grade ?? entry.schoolClass?.grade ?? null;
      if (!structure || !structure.academicYearId || !Number.isInteger(grade)) return null;
      return {
        id: entry.id,
        classId: entry.classId,
        academicYearId: structure.academicYearId,
        grade,
        teacherId: entry.teacherId,
        structure: {
          ...structure,
          grade,
        },
      } satisfies TimetableConfigRecord;
    });
  return configs
    .filter(Boolean)
    .sort((left, right) => left!.academicYearId.localeCompare(right!.academicYearId) || left!.grade - right!.grade) as TimetableConfigRecord[];
}

function notifyAfterMutation() {
  if (setupRefreshSuppressionDepth > 0) {
    return;
  }
  if (typeof window !== 'undefined') {
    if (pendingSetupRefreshTimeout != null) {
      window.clearTimeout(pendingSetupRefreshTimeout);
    }
    pendingSetupRefreshTimeout = window.setTimeout(() => {
      pendingSetupRefreshTimeout = null;
      notifySetupChanged();
    }, 250);
  }
}

async function runMutationWithRefresh<T>(action: () => Promise<T>) {
  const result = await action();
  notifyAfterMutation();
  return result;
}

async function runWithSuppressedSetupRefresh<T>(action: () => Promise<T>) {
  setupRefreshSuppressionDepth += 1;
  try {
    return await action();
  } finally {
    setupRefreshSuppressionDepth = Math.max(0, setupRefreshSuppressionDepth - 1);
    notifyAfterMutation();
  }
}

export async function runSetupMutationBatch<T>(action: () => Promise<T>) {
  return runWithSuppressedSetupRefresh(action);
}

function withClassAlias<T extends { schoolClass?: unknown }>(record: T): WithSchoolClass<T> {
  return { ...record, class: record.schoolClass };
}

function withClassAliases<T extends { schoolClass?: unknown }>(records: T[] | null | undefined) {
  return (records ?? []).map(withClassAlias);
}

function isPlatformUser(user: Pick<UserContext, 'role'>) {
  return ['platform_admin', 'super_admin', 'admin'].includes(user.role.toLowerCase());
}

function normalizeRoleValue(value: string | null | undefined) {
  return String(value ?? '').trim().toLowerCase();
}

function normalizeAttendanceModeValue(value: string | null | undefined): AttendanceMode | null {
  const mode = String(value ?? '').trim().toLowerCase();
  return mode === 'per_day' || mode === 'per_period' ? mode : null;
}

function normalizeSubjectKey(value: string | null | undefined) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function dedupeSubjectNames(values: string[]) {
  const seen = new Set<string>();
  return values
    .map((value) => String(value ?? '').trim().replace(/\s+/g, ' '))
    .filter((value) => {
      const key = normalizeSubjectKey(value);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

async function requireCurrentUser() {
  const user = await getCurrentUserContext();
  if (!user) throw new Error('Authenticated user is not provisioned in this organization.');
  return user;
}

async function assertFeeManagerAccess() {
  const user = await requireCurrentUser();
  const role = normalizeRoleValue(user.role);
  if (isPlatformUser(user) || ['principal', 'administrator', 'accountant'].includes(role)) {
    return user;
  }
  throw new Error('Only Principal, Administrator, and Accountant roles can manage fee collection.');
}

async function assertBranchAccess(branchId: string) {
  const user = await requireCurrentUser();
  if (isPlatformUser(user)) return user;
  if (!user.branchId || user.branchId !== branchId) {
    throw new Error('Access denied: this record belongs to another branch.');
  }
  return user;
}

async function assertOrganizationAccess(organizationId: string) {
  const user = await requireCurrentUser();
  if (isPlatformUser(user)) return user;
  if (!user.organizationId || user.organizationId !== organizationId) {
    throw new Error('Access denied: this record belongs to another organization.');
  }
  return user;
}

async function assertTenantAccess(data: { organizationId?: string | null; branchId?: string | null }) {
  if (data.organizationId) await assertOrganizationAccess(data.organizationId);
  if (data.branchId) await assertBranchAccess(data.branchId);
}

async function assertClassAccess(classId: string) {
  const user = await requireCurrentUser();
  if (isPlatformUser(user)) return user;
  if (!user.branchId) throw new Error('Access denied: user is not assigned to a branch.');

  const { data } = await executeFreshQuery<generated.GetPrincipalSetupData>(
    generated.getPrincipalSetupRef(dc(), {
      branchId: user.branchId,
      limit: 300,
      offset: 0,
    }),
  );
  const allowed = (data.classes ?? []).some((schoolClass) => schoolClass.id === classId);
  if (!allowed) throw new Error('Access denied: this class belongs to another branch.');
  return user;
}

async function assertStudentAccess(studentId: string) {
  const user = await requireCurrentUser();
  if (isPlatformUser(user)) return user;
  if (!user.branchId) throw new Error('Access denied: user is not assigned to a branch.');

  const { data } = await executeFreshQuery<generated.GetBranchStudentsData>(
    generated.getBranchStudentsRef(dc(), {
      branchId: user.branchId,
      limit: 1000,
      offset: 0,
    }),
  );
  const allowed = (data.students ?? []).some((student) => student.id === studentId);
  if (!allowed) throw new Error('Access denied: this student belongs to another branch.');
  return user;
}

function resolveLanguageSubjectIdsForStudent(args: {
  studentId: string;
  classSubjects: StudentSubjectConfigurationClassSubject[];
  selections: StudentLanguageSelectionRecord[];
}) {
  const classSubjectByKey = new Map(
    args.classSubjects.map((subject) => [normalizeSubjectKey(subject.subjectName), subject]),
  );

  const result = new Map<StudentLanguageSlot, StudentSubjectConfigurationClassSubject>();
  for (const selection of args.selections) {
    if (selection.studentId !== args.studentId) continue;
    const slot = String(selection.languageSlot ?? '').trim().toLowerCase() as StudentLanguageSlot;
    if (slot !== 'first' && slot !== 'second' && slot !== 'third') continue;
    const directMatch = args.classSubjects.find((subject) => subject.id === selection.classSubjectId);
    const fallbackMatch =
      classSubjectByKey.get(normalizeSubjectKey(selection.classSubject?.subjectName)) ??
      classSubjectByKey.get(normalizeSubjectKey(selection.languageOption?.name));
    const resolved = directMatch ?? fallbackMatch;
    if (resolved) {
      result.set(slot, resolved);
    }
  }

  return result;
}

function resolveAllLanguageSubjectIds(
  classSubjects: StudentSubjectConfigurationClassSubject[],
  selections: StudentLanguageSelectionRecord[],
) {
  const allLanguageSubjectIds = new Set<string>();
  const classSubjectByKey = new Map(
    classSubjects.map((subject) => [normalizeSubjectKey(subject.subjectName), subject]),
  );

  for (const selection of selections) {
    if (selection.classSubjectId) {
      allLanguageSubjectIds.add(selection.classSubjectId);
      continue;
    }

    const fallbackMatch =
      classSubjectByKey.get(normalizeSubjectKey(selection.classSubject?.subjectName)) ??
      classSubjectByKey.get(normalizeSubjectKey(selection.languageOption?.name));
    if (fallbackMatch) {
      allLanguageSubjectIds.add(fallbackMatch.id);
    }
  }

  return allLanguageSubjectIds;
}

function buildEffectiveStudentSubjectIds(args: {
  studentId: string;
  classSubjects: StudentSubjectConfigurationClassSubject[];
  selections: StudentLanguageSelectionRecord[];
}) {
  const selectedLanguageSubjects = resolveLanguageSubjectIdsForStudent(args);
  if (selectedLanguageSubjects.size === 0) {
    return args.classSubjects.map((subject) => subject.id);
  }

  const allLanguageSubjectIds = resolveAllLanguageSubjectIds(
    args.classSubjects,
    args.selections,
  );

  const regularSubjectIds = args.classSubjects
    .filter((subject) => !allLanguageSubjectIds.has(subject.id))
    .map((subject) => subject.id);

  return Array.from(
    new Set([
      ...regularSubjectIds,
      ...Array.from(selectedLanguageSubjects.values()).map((subject) => subject.id),
    ]),
  );
}

async function ensureSubjectCatalogEntries(args: {
  organizationId: string;
  branchId: string;
  existingSubjects: SubjectRecord[];
  subjectNames: string[];
}) {
  const existingKeys = new Set(
    args.existingSubjects
      .filter((subject) => subject.isActive)
      .map((subject) => normalizeSubjectKey(subject.name)),
  );

  for (const subjectName of dedupeSubjectNames(args.subjectNames)) {
    const key = normalizeSubjectKey(subjectName);
    if (!key || existingKeys.has(key)) continue;
    await createSubject({
      organizationId: args.organizationId,
      branchId: args.branchId,
      name: subjectName,
    });
    existingKeys.add(key);
  }
}

async function ensureLanguageOptionsForSubjectNames(args: {
  organizationId: string;
  branchId: string;
  existingOptions: LanguageOptionRecord[];
  subjectNames: string[];
}) {
  const existingKeys = new Set(
    args.existingOptions
      .filter((option) => option.isActive)
      .map((option) => normalizeSubjectKey(option.name)),
  );

  let nextDisplayOrder = args.existingOptions.length;
  for (const subjectName of dedupeSubjectNames(args.subjectNames)) {
    const key = normalizeSubjectKey(subjectName);
    if (!key || existingKeys.has(key)) continue;
    await createLanguageOption({
      organizationId: args.organizationId,
      branchId: args.branchId,
      name: subjectName,
      code: null,
      displayOrder: nextDisplayOrder,
    });
    nextDisplayOrder += 1;
    existingKeys.add(key);
  }
}

// ============================================================
// QUERY TYPES
// ============================================================

export type UserContext = ArrayItem<generated.GetCurrentUserContextData['users']>;
export type OrganizationRecord = ArrayItem<generated.GetPlatformAdminOrganizationsData['organizations']>;
export type BranchRecord = ArrayItem<generated.GetOrganizationBranchesData['branches']>;
export type AcademicYearRecord = ArrayItem<generated.GetPrincipalSetupData['academicYears']>;
export type ClassRecord = ArrayItem<generated.GetPrincipalSetupData['classes']>;
export type FeeConfigRecord = ArrayItem<generated.GetPrincipalSetupData['feeConfigs']>;
export type HolidayRecord = ArrayItem<generated.GetPrincipalSetupData['holidays']>;
export type BranchHolidayRecord = ArrayItem<generated.GetBranchHolidaysData['holidays']>;
export type EventRecord = ArrayItem<generated.GetPrincipalSetupData['events']>;
export type SubjectRecord = ArrayItem<generated.GetPrincipalSetupData['subjects']>;
export type SyllabusBoardRecord = ArrayItem<generated.GetSyllabusBoardsData['syllabusBoards']>;
export type SyllabusSubjectRecord = ArrayItem<generated.GetSyllabusSubjectsData['syllabusSubjects']>;
export type SchoolSyllabusConfigRecord = ArrayItem<generated.GetSyllabusConfigurationData['schoolSyllabusConfigs']>;
export type ClassSubjectRecord = WithSchoolClass<ArrayItem<generated.GetPrincipalSetupData['classSubjects']>>;
export type LanguageOptionRecord = ArrayItem<generated.GetPrincipalSetupData['languageOptions']>;
export type GradeLanguageRuleRecord = ArrayItem<generated.GetPrincipalSetupData['gradeLanguageRules']>;
export type GradeLanguageRuleOptionRecord = ArrayItem<generated.GetPrincipalSetupData['gradeLanguageRuleOptions']>;
export type StudentLanguageSelectionRecord = ArrayItem<generated.GetPrincipalSetupData['studentLanguageSelections']>;
export type TeacherSubjectRecord = WithSchoolClass<ArrayItem<generated.GetPrincipalSetupData['teacherSubjects']>>;
export type TeacherSubjectAssignmentRecord = ArrayItem<generated.GetPrincipalSetupData['teacherSubjectAssignments']>;
export type TeacherClassAssignmentRecord = WithSchoolClass<ArrayItem<generated.GetPrincipalSetupData['teacherClassAssignments']>>;
export type StudentRecord = WithSchoolClass<ArrayItem<generated.GetBranchStudentsData['students']>>;
export type StaffRecord = ArrayItem<generated.GetBranchStaffData['staff']>;
export type TimetableRecord = WithSchoolClass<ArrayItem<generated.GetBranchTimetableData['timetable']>>;
export type ExamScheduleRecord = ArrayItem<generated.GetBranchExamSchedulesData['examSchedules']>;
export type AssignmentRecord = ArrayItem<generated.GetTeacherWorkspaceData['assignments']>;
export type AttendanceRecord = ArrayItem<generated.GetClassAttendanceByDateData['attendance']>;
export type MarkRecord = ArrayItem<generated.GetParentWorkspaceData['marks']>;
export type ClassWindowRecord = ArrayItem<generated.GetTeacherWorkspaceData['classWindowEntries']>;
export type NotificationRecord = ArrayItem<generated.GetParentWorkspaceData['notifications']>;
export type PromotionStudentRecord = WithSchoolClass<ArrayItem<generated.GetStudentPromotionWorkspaceData['students']>>;
export type PromotionAcademicRecord = WithSchoolClass<ArrayItem<generated.GetStudentPromotionWorkspaceData['studentAcademicRecords']>>;
export type ExitAcademicRecord = WithSchoolClass<ArrayItem<generated.GetStudentExitRecordsData['studentAcademicRecords']>>;
export type FeeManagementWorkspace = generated.GetFeeManagementWorkspaceData;
export type FeeStructureRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeStructures']>;
export type FeeComponentRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeComponents']>;
export type FeeGradeMappingRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeGradeMappings']>;
export type FeeInstallmentRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeInstallments']>;
export type FeeDiscountRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeDiscounts']>;
export type StudentFeeAssignmentRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['studentFeeAssignments']>;
export type NonAcademicFeeItemRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['nonAcademicFeeItems']>;
export type NonAcademicFeeAssignmentRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['nonAcademicFeeAssignments']>;
export type FeePaymentRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feePayments']>;
export type FeeReceiptRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeReceipts']>;
export type PaymentGatewayReconciliationRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['paymentGatewayReconciliations']>;
export type FeeReminderRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['feeReminders']>;
export type BranchFeeSettingRecord = ArrayItem<generated.GetFeeManagementWorkspaceData['branchFeeSettings']>;
export type AcademicFeeEntryRecord = ArrayItem<generated.GetAcademicFeeEntriesData['academicFeeEntries']>;
export type LeaveWorkspaceData = generated.GetLeaveWorkspaceData;
export type LeaveRequestRecord = ArrayItem<generated.GetLeaveWorkspaceData['leaveRequests']>;
export type LeaveWorkspaceStudentRecord = ArrayItem<generated.GetLeaveWorkspaceData['students']>;
export type ClassTeacherClassRecord = ArrayItem<generated.GetLeaveWorkspaceData['classes']>;
export type AttendanceMode = 'per_day' | 'per_period';
export type AttendanceModeStatus = {
  academicYearId: string;
  attendanceMode: AttendanceMode | null;
  canChange: boolean;
  hasAttendanceData: boolean;
  dailyAttendanceCount: number;
  periodAttendanceCount: number;
  message: string;
};
export type SaveSubjectConfigurationResponse = {
  academicYearId: string;
  syllabusId: string;
  savedClassCount: number;
  activeSubjectCount: number;
  insertedSubjectCount: number;
  reactivatedSubjectCount: number;
  updatedSubjectCount: number;
  removedSubjectCount: number;
  duplicateSubjectCount: number;
};
export type UserAccessState = {
  userId: string;
  role: string;
  hasEmail: boolean;
  hasPhone: boolean;
  requiresPasswordSetup: boolean;
};
export type StudentSubjectConfigurationClassSubject = {
  id: string;
  subjectName: string;
  teacherId?: string | null;
};
export type StudentLanguageSlot = 'first' | 'second' | 'third';
export type StudentSubjectConfigurationStudent = {
  id: string;
  name: string;
  parentId?: string | null;
  admissionNumber?: string;
  usesCustomSubjects: boolean;
  configuredClassSubjectIds: string[];
  effectiveClassSubjectIds: string[];
  firstLanguageClassSubjectId?: string;
  secondLanguageClassSubjectId?: string;
  thirdLanguageClassSubjectId?: string;
  firstLanguageName?: string;
  secondLanguageName?: string;
  thirdLanguageName?: string;
};
export type StudentSubjectConfigurationResponse = {
  classId: string;
  classLabel: string;
  academicYearId?: string;
  classSubjects: StudentSubjectConfigurationClassSubject[];
  students: StudentSubjectConfigurationStudent[];
  hasAnyCustomSelections: boolean;
};
export type ParentStudentSubjectViewResponse = {
  classId: string;
  classLabel: string;
  classSubjects: StudentSubjectConfigurationClassSubject[];
  student: StudentSubjectConfigurationStudent | null;
};

type LanguageSelectionDraft = Partial<Record<StudentLanguageSlot, string>>;
export type SetupProgressData = {
  academicYears?: Array<{ id: string; name?: string; startDate?: string; endDate?: string; isActive?: boolean }>;
  classes?: Array<{ id: string; academicYearId: string; classTeacherId?: string | null }>;
  schoolSyllabusConfigs?: Array<{ id?: string; academicYearId: string; syllabusId?: string }>;
  classSubjects?: Array<{ id: string; classId: string; subjectName?: string; teacherId?: string | null }>;
  languageOptions?: unknown[];
  gradeLanguageRules?: unknown[];
  studentLanguageSelections?: unknown[];
  teacherClassAssignments?: Array<{ id?: string; classId: string; teacherId?: string }>;
  users?: Array<{ id?: string; role: string; name?: string }>;
  students?: unknown[];
  feeConfigs?: unknown[];
  feeStructures?: unknown[];
  nonAcademicFeeItems?: unknown[];
  timetable?: unknown[];
  holidays?: unknown[];
  events?: unknown[];
};

export type SchoolCalendarEntryType = 'holiday' | 'event';
export type SchoolCalendarApplicableTo = 'all' | 'grade' | 'class';
export type SchoolCalendarEntryRecord = {
  id: string;
  title: string;
  description?: string | null;
  date: string;
  type: SchoolCalendarEntryType;
  applicableTo: SchoolCalendarApplicableTo;
  classId?: string | null;
  grade?: number | null;
  classLabel?: string | null;
  scopeLabel: string;
  sourceTable: 'events' | 'holidays';
};
export type SchoolCalendarEntriesResponse = {
  entries: SchoolCalendarEntryRecord[];
};
export type SaveSchoolCalendarEntryResponse = {
  entry: SchoolCalendarEntryRecord;
};

function buildAttendanceModeStatus(args: {
  academicYearId: string;
  attendanceMode: AttendanceMode | null;
  hasDailyAttendance: boolean;
  hasPeriodAttendance: boolean;
}): AttendanceModeStatus {
  const hasAttendanceData = args.hasDailyAttendance || args.hasPeriodAttendance;
  const message = hasAttendanceData
    ? 'Attendance mode is locked for the current academic year. You can change this only when creating a new academic year.'
    : args.attendanceMode
      ? 'Attendance mode can still be updated because no attendance has been recorded for this academic year yet.'
      : 'Select the attendance mode for this academic year before daily operations begin.';

  return {
    academicYearId: args.academicYearId,
    attendanceMode: args.attendanceMode,
    canChange: !hasAttendanceData,
    hasAttendanceData,
    dailyAttendanceCount: args.hasDailyAttendance ? 1 : 0,
    periodAttendanceCount: args.hasPeriodAttendance ? 1 : 0,
    message,
  };
}

async function loadAttendanceModeWorkspace(academicYearId: string) {
  const { data } = await executeFreshQuery<generated.GetAcademicYearAttendanceStatusData>(
    generated.getAcademicYearAttendanceStatusRef(dc(), { academicYearId }),
  );
  const academicYear = data.academicYears[0];
  if (!academicYear) {
    throw new Error('Academic year not found.');
  }

  return {
    academicYear,
    hasDailyAttendance: (data.attendance ?? []).length > 0,
    hasPeriodAttendance: (data.periodAttendanceRecords ?? []).length > 0,
  };
}

async function assertAttendanceModePermission(academicYearId: string) {
  const caller = await requireCurrentUser();
  const role = normalizeRoleValue(caller.role);
  const allowedRoles = new Set([
    'principal',
    'administrator',
    'accountant',
    'admin',
    'platform_admin',
  ]);
  if (!allowedRoles.has(role)) {
    throw new Error('Only principal, administrator, and accountant roles can manage attendance configuration.');
  }

  const workspace = await loadAttendanceModeWorkspace(academicYearId);
  if (
    !isPlatformUser(caller) &&
    caller.branchId &&
    caller.branchId !== workspace.academicYear.branchId
  ) {
    throw new Error('Access denied: this academic year belongs to another branch.');
  }

  return { caller, ...workspace };
}

async function assertPasswordSetupManagementPermission(targetUserId: string) {
  const caller = await requireCurrentUser();
  const role = normalizeRoleValue(caller.role);
  const allowedRoles = new Set([
    'principal',
    'administrator',
    'accountant',
    'admin',
    'platform_admin',
  ]);
  if (!allowedRoles.has(role)) {
    throw new Error('Only principal, administrator, and accountant roles can manage staff login setup.');
  }

  if (isPlatformUser(caller)) {
    return caller;
  }

  if (!caller.branchId) {
    throw new Error('Access denied: user is not assigned to a branch.');
  }

  if (!targetUserId.trim()) {
    throw new Error('userId is required.');
  }

  return caller;
}

// ============================================================
// QUERIES
// ============================================================

export async function getCurrentUserContext(): Promise<UserContext | null> {
  const { data } = await executeFreshQuery<generated.GetCurrentUserContextData>(
    generated.getCurrentUserContextRef(dc()),
  );
  if (data.users[0]) return data.users[0];

  const phoneResult = await executeFreshQuery<generated.GetCurrentUserByVerifiedPhoneData>(
    generated.getCurrentUserByVerifiedPhoneRef(dc()),
  );
  return phoneResult.data.users[0] ?? null;
}

export async function getPlatformAdminOrganizations(limit = 20, offset = 0) {
  const { data } = await executeFreshQuery<generated.GetPlatformAdminOrganizationsData>(
    generated.getPlatformAdminOrganizationsRef(dc(), { limit, offset }),
  );
  return data;
}

export async function getOrganizationBranches(organizationId: string) {
  await assertOrganizationAccess(organizationId);
  const { data } = await executeFreshQuery<generated.GetOrganizationBranchesData>(
    generated.getOrganizationBranchesRef(dc(), { organizationId }),
  );
  return data;
}

const DEFAULT_PRINCIPAL_SETUP_CLASS_LIMIT = 300;

export async function getBranchStaff(branchId: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetBranchStaffData>(
    generated.getBranchStaffRef(dc(), { branchId }),
  );
  return data;
}

export async function getSyllabusBoards() {
  const { data } = await executeFreshQuery<generated.GetSyllabusBoardsData>(
    generated.getSyllabusBoardsRef(dc()),
  );
  return data;
}

export async function getBranchSubjects(branchId: string) {
  const result = await executeFreshQuery<generated.GetBranchSubjectsData>(
    generated.getBranchSubjectsRef(dc(), { branchId }),
  );
  return result.data;
}

export async function getSyllabusSubjects(syllabusId: string) {
  const { data } = await executeFreshQuery<generated.GetSyllabusSubjectsData>(
    generated.getSyllabusSubjectsRef(dc(), { syllabusId }),
  );
  return data;
}

export async function getSyllabusConfiguration(branchId: string, academicYearId: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetSyllabusConfigurationData>(
    generated.getSyllabusConfigurationRef(dc(), { branchId, academicYearId }),
  );
  return {
    ...data,
    syllabusBoards: data.syllabusBoards ?? [],
    schoolSyllabusConfigs: data.schoolSyllabusConfigs ?? [],
    classes: data.classes ?? [],
    classSubjects: withClassAliases(data.classSubjects),
    teacherSubjects: withClassAliases(data.teacherSubjects),
  };
}

export async function getBranchStudents(branchId: string, _classId?: string, limit = 100, offset = 0) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetBranchStudentsData>(
    generated.getBranchStudentsRef(dc(), { branchId, limit, offset }),
  );
  return {
    ...data,
    students: withClassAliases(data.students),
    studentLanguageSelections: data.studentLanguageSelections ?? [],
  };
}

export async function getClassStudents(classId: string) {
  await assertClassAccess(classId);
  const { data } = await executeFreshQuery<generated.GetClassStudentsData>(
    generated.getClassStudentsRef(dc(), { classId }),
  );
  return data;
}

export async function getPrincipalSetup(
  branchId: string,
  limit = DEFAULT_PRINCIPAL_SETUP_CLASS_LIMIT,
  offset = 0,
) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetPrincipalSetupData>(
    generated.getPrincipalSetupRef(dc(), { branchId, limit, offset }),
  );
  return {
    ...data,
    academicYears: data.academicYears ?? [],
    classes: data.classes ?? [],
    subjects: data.subjects ?? [],
    schoolSyllabusConfigs: data.schoolSyllabusConfigs ?? [],
    classSubjects: withClassAliases(data.classSubjects),
    languageOptions: data.languageOptions ?? [],
    gradeLanguageRules: data.gradeLanguageRules ?? [],
    gradeLanguageRuleOptions: data.gradeLanguageRuleOptions ?? [],
    studentLanguageSelections: data.studentLanguageSelections ?? [],
    teacherSubjectAssignments: data.teacherSubjectAssignments ?? [],
    teacherClassAssignments: withClassAliases(data.teacherClassAssignments),
    teacherSubjects: withClassAliases(data.teacherSubjects),
    feeConfigs: data.feeConfigs ?? [],
    feeStructures: data.feeStructures ?? [],
    branchFeeSettings: data.branchFeeSettings ?? [],
    holidays: data.holidays ?? [],
    events: data.events ?? [],
  };
}

export async function getBranchTimetable(branchId: string, _classId?: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetBranchTimetableData>(
    generated.getBranchTimetableRef(dc(), { branchId }),
  );
  const timetableConfigs = extractTimetableConfigs(data.timetable);
  return {
    ...data,
    timetable: withClassAliases((data.timetable ?? []).filter((entry) => !isTimetableConfigEntry(entry))),
    timetableConfigs,
  };
}

export async function getAllBranchClassSubjects(branchId: string) {
  const { data } = await executeFreshQuery<generated.GetAllBranchClassSubjectsData>(
    generated.getAllBranchClassSubjectsRef(dc(), { branchId }),
  );
  return data;
}

export async function getTeacherWorkspace(date: string, limit = 50, offset = 0) {
  const { data } = await executeFreshQuery<generated.GetTeacherWorkspaceData>(
    generated.getTeacherWorkspaceRef(dc(), { date, limit, offset }),
  );
  return {
    ...data,
    timetable: withClassAliases((data.timetable ?? []).filter((entry) => !isTimetableConfigEntry(entry))),
  };
}

export async function getParentWorkspace(date: string, limit = 50, offset = 0) {
  const { data } = await executeFreshQuery<generated.GetParentWorkspaceData>(
    generated.getParentWorkspaceRef(dc(), { date, limit, offset }),
  );
  return {
    ...data,
    students: withClassAliases(data.students),
    studentLanguageSelections: data.studentLanguageSelections ?? [],
    nonAcademicFeeAssignments: data.nonAcademicFeeAssignments ?? [],
    feeReminders: data.feeReminders ?? [],
  };
}

export async function getClassAttendanceByDate(classId: string, date: string) {
  await assertClassAccess(classId);
  const { data } = await executeFreshQuery<generated.GetClassAttendanceByDateData>(
    generated.getClassAttendanceByDateRef(dc(), { classId, date }),
  );
  return data;
}

export async function getSchoolSetupProgress(branchId: string) {
  await assertBranchAccess(branchId);
  const setup = await getPrincipalSetup(branchId);
  const [staffData, studentData, timetableData, feeData] = await Promise.all([
    getBranchStaff(branchId).catch(() => ({ staff: [] as StaffRecord[] })),
    getBranchStudents(branchId, undefined, 5).catch(() => ({ students: [] as StudentRecord[] })),
    getBranchTimetable(branchId).catch(() => ({ timetable: [] as TimetableRecord[] })),
    getFeeManagementWorkspace(branchId, 50).catch(() => ({ nonAcademicFeeItems: [] as NonAcademicFeeItemRecord[] })),
  ]);

  return {
    ...setup,
    users: staffData.staff.map((staffMember) => staffMember.user),
    students: studentData.students,
    languageOptions: setup.languageOptions ?? [],
    gradeLanguageRules: setup.gradeLanguageRules ?? [],
    studentLanguageSelections: setup.studentLanguageSelections ?? [],
    timetable: timetableData.timetable,
    nonAcademicFeeItems: feeData.nonAcademicFeeItems ?? [],
  } satisfies SetupProgressData;
}

export async function getSchoolCalendarEntries(data: {
  branchId: string;
  startDate: string;
  endDate: string;
}) {
  await assertBranchAccess(data.branchId);
  const [holidayData, eventData] = await Promise.all([
    executeFreshQuery<generated.GetBranchHolidaysData>(
      generated.getBranchHolidaysRef(dc(), { branchId: data.branchId, date: data.startDate }),
    ),
    executeFreshQuery<generated.GetParentEventsData>(
      generated.getParentEventsRef(dc(), { branchId: data.branchId, date: data.startDate }),
    ),
  ]);

  const entries: SchoolCalendarEntryRecord[] = [
    ...(holidayData.data.holidays ?? [])
      .filter((holiday) => holiday.date <= data.endDate)
      .map((holiday) => ({
        id: holiday.id,
        title: holiday.title,
        description: holiday.description ?? null,
        date: holiday.date,
        type: 'holiday' as const,
        applicableTo: 'all' as const,
        classId: null,
        grade: null,
        classLabel: null,
        scopeLabel: 'All School',
        sourceTable: 'holidays' as const,
      })),
    ...(eventData.data.events ?? [])
      .filter((schoolEvent) => schoolEvent.eventDate <= data.endDate)
      .map((schoolEvent) => ({
        id: schoolEvent.id,
        title: schoolEvent.title,
        description: schoolEvent.description ?? null,
        date: schoolEvent.eventDate,
        type: 'event' as const,
        applicableTo: 'all' as const,
        classId: null,
        grade: null,
        classLabel: null,
        scopeLabel: 'All School',
        sourceTable: 'events' as const,
      })),
  ];

  entries.sort((left, right) =>
    left.date.localeCompare(right.date) ||
    left.type.localeCompare(right.type) ||
    left.title.localeCompare(right.title)
  );

  return { entries } satisfies SchoolCalendarEntriesResponse;
}

export async function saveSchoolCalendarEntry(data: {
  branchId: string;
  title: string;
  type: SchoolCalendarEntryType;
  date: string;
  description?: string;
  applicableTo: SchoolCalendarApplicableTo;
  classId?: string | null;
  grade?: number | null;
}) {
  await assertBranchAccess(data.branchId);
  if (data.applicableTo !== 'all' || data.classId || data.grade) {
    throw new Error('School calendar entries are currently saved at all-school scope.');
  }

  if (data.type === 'holiday') {
    const holidayData = await addHoliday(data.branchId, data.title, data.date, data.description);
    return {
      entry: {
        id: holidayData.holiday_insert.id,
        title: data.title,
        description: data.description ?? null,
        date: data.date,
        type: 'holiday',
        applicableTo: 'all',
        classId: null,
        grade: null,
        classLabel: null,
        scopeLabel: 'All School',
        sourceTable: 'holidays',
      },
    } satisfies SaveSchoolCalendarEntryResponse;
  }

  const eventData = await createEvent({
    branchId: data.branchId,
    title: data.title,
    description: data.description ?? '',
    eventDate: data.date,
  });

  return {
    entry: {
      id: eventData.event_insert.id,
      title: data.title,
      description: data.description ?? null,
      date: data.date,
      type: 'event',
      applicableTo: 'all',
      classId: null,
      grade: null,
      classLabel: null,
      scopeLabel: 'All School',
      sourceTable: 'events',
    },
  } satisfies SaveSchoolCalendarEntryResponse;
}

export async function getStudentPromotionWorkspace(
  branchId: string,
  sourceAcademicYearId: string,
  limit = 200,
  offset = 0
) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetStudentPromotionWorkspaceData>(
    generated.getStudentPromotionWorkspaceRef(dc(), {
      branchId,
      sourceAcademicYearId,
      limit,
      offset,
    }),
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
  offset = 0
) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetStudentExitRecordsData>(
    generated.getStudentExitRecordsRef(dc(), {
      branchId,
      academicYearId,
      status,
      limit,
      offset,
    }),
  );
  return {
    ...data,
    studentAcademicRecords: data.studentAcademicRecords.map(withClassAlias),
  };
}

export async function getParentEvents(branchId: string, date: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetParentEventsData>(
    generated.getParentEventsRef(dc(), { branchId, date }),
  );
  return data;
}

export async function getBranchHolidays(branchId: string, date: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetBranchHolidaysData>(
    generated.getBranchHolidaysRef(dc(), { branchId, date }),
  );
  return data;
}

export async function getFeeManagementWorkspace(branchId: string, limit = 300, offset = 0) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetFeeManagementWorkspaceData>(
    generated.getFeeManagementWorkspaceRef(dc(), { branchId, limit, offset }),
  );
  return {
    ...data,
    branchFeeSettings: data.branchFeeSettings ?? [],
    nonAcademicFeeAssignments: data.nonAcademicFeeAssignments ?? [],
    feeReminders: data.feeReminders ?? [],
  };
}

export async function getLeaveWorkspace(branchId: string, limit = 200, offset = 0) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetLeaveWorkspaceData>(
    generated.getLeaveWorkspaceRef(dc(), { branchId, limit, offset }),
  );
  return data;
}

export async function getBranchExamSchedules(branchId: string) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetBranchExamSchedulesData>(
    generated.getBranchExamSchedulesRef(dc(), { branchId }),
  );
  return data.examSchedules ?? [];
}

// ============================================================
// MUTATIONS
// ============================================================

export async function createOrganization(name: string) {
  const { data } = await runMutationWithRefresh(() =>
    generated.createOrganization(dc(), { name }),
  );
  return data;
}

export async function createBranch(organizationId: string, name: string, address?: string) {
  await assertOrganizationAccess(organizationId);
  const { data } = await runMutationWithRefresh(() =>
    generated.createBranch(dc(), {
      organizationId,
      name,
      address: address ?? null,
    }),
  );
  return data;
}

export async function createUser(data: {
  firebaseUid: string;
  organizationId?: string;
  branchId?: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() =>
    generated.createUser(dc(), {
      firebaseUid: data.firebaseUid,
      organizationId: data.organizationId ?? null,
      branchId: data.branchId ?? null,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      role: data.role,
    }),
  );
  return result.data;
}

export async function createAcademicYear(data: {
  organizationId: string;
  branchId: string;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createAcademicYear(dc(), data));
  return result.data;
}

export async function createClass(data: {
  organizationId: string;
  branchId: string;
  academicYearId: string;
  grade: number;
  section: string;
  classTeacherId?: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createClass(dc(), {
    ...data,
    classTeacherId: data.classTeacherId ?? null,
  }));
  return result.data;
}

export async function assignClassTeacher(classId: string, classTeacherId: string | null) {
  const { data } = await runMutationWithRefresh(() =>
    generated.assignClassTeacher(dc(), { classId, classTeacherId }),
  );
  return data;
}

export async function deleteClass(classId: string) {
  const { data } = await runMutationWithRefresh(() => generated.deleteClass(dc(), { classId }));
  return data;
}

export async function createSubject(data: {
  organizationId: string;
  branchId: string;
  name: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createSubject(dc(), data));
  return result.data;
}

export async function createClassSubject(data: {
  classId: string;
  subjectName: string;
  teacherId?: string;
}) {
  await assertClassAccess(data.classId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createClassSubject(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    classId: data.classId,
    subjectName: data.subjectName,
    teacherId: data.teacherId ?? null,
  }));
  return result.data;
}

export async function renameClassSubject(classSubjectId: string, subjectName: string) {
  const { data } = await runMutationWithRefresh(() =>
    generated.renameClassSubject(dc(), { classSubjectId, subjectName }),
  );
  return data;
}

export async function assignClassSubjectTeacher(classSubjectId: string, teacherId?: string | null) {
  const { data } = await runMutationWithRefresh(() =>
    generated.assignClassSubjectTeacher(dc(), {
      classSubjectId,
      teacherId: teacherId ?? null,
    }),
  );
  return data;
}

export async function removeClassSubject(classSubjectId: string) {
  const { data } = await runMutationWithRefresh(() =>
    generated.removeClassSubject(dc(), { classSubjectId }),
  );
  return data;
}

export async function createLanguageOption(data: {
  organizationId: string;
  branchId: string;
  name: string;
  code?: string | null;
  displayOrder?: number;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createLanguageOption(dc(), {
    organizationId: data.organizationId,
    branchId: data.branchId,
    name: data.name,
    code: data.code ?? null,
    displayOrder: data.displayOrder ?? 0,
  }));
  return result.data;
}

export async function updateLanguageOption(data: {
  languageOptionId: string;
  name: string;
  code?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}) {
  const result = await runMutationWithRefresh(() => generated.updateLanguageOption(dc(), {
    languageOptionId: data.languageOptionId,
    name: data.name,
    code: data.code ?? null,
    displayOrder: data.displayOrder ?? 0,
    isActive: data.isActive ?? true,
  }));
  return result.data;
}

export async function createGradeLanguageRule(data: {
  organizationId: string;
  branchId: string;
  grade: number;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createGradeLanguageRule(dc(), data));
  return result.data;
}

export async function updateGradeLanguageRule(data: {
  gradeLanguageRuleId: string;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
}) {
  const result = await runMutationWithRefresh(() => generated.updateGradeLanguageRule(dc(), data));
  return result.data;
}

export async function createGradeLanguageRuleOption(data: {
  gradeLanguageRuleId: string;
  languageOptionId: string;
  languageSlot: string;
  isDefault?: boolean;
}) {
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createGradeLanguageRuleOption(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    gradeLanguageRuleId: data.gradeLanguageRuleId,
    languageOptionId: data.languageOptionId,
    languageSlot: data.languageSlot,
    isDefault: data.isDefault ?? false,
  }));
  return result.data;
}

export async function deleteGradeLanguageRuleOption(gradeLanguageRuleOptionId: string) {
  const result = await runMutationWithRefresh(() =>
    generated.deleteGradeLanguageRuleOption(dc(), { gradeLanguageRuleOptionId }),
  );
  return result.data;
}

export async function createTeacherSubject(data: {
  teacherId: string;
  classId: string;
  classSubjectId: string;
  subjectName: string;
}) {
  await assertClassAccess(data.classId);
  const caller = await requireCurrentUser();
  try {
    const result = await runMutationWithRefresh(() => generated.createTeacherSubject(dc(), {
      organizationId: caller.organizationId!,
      branchId: caller.branchId!,
      teacherId: data.teacherId,
      classId: data.classId,
      classSubjectId: data.classSubjectId,
      subjectName: data.subjectName,
    }));
    return result.data;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (
      message.includes('ALREADY_EXISTS') ||
      message.includes('violates SQL unique constraint') ||
      message.includes('teacher_subjects_teacherId_classSubjectId_uidx')
    ) {
      console.warn('Teacher subject assignment already exists; skipping duplicate insert.', {
        teacherId: data.teacherId,
        classSubjectId: data.classSubjectId,
      });
      return null;
    }
    throw error;
  }
}

export async function assignTeacherSubject(data: {
  organizationId: string;
  branchId: string;
  teacherId: string;
  subjectId: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.assignTeacherSubject(dc(), data));
  return result.data;
}

export async function removeTeacherSubject(id: string) {
  const result = await runMutationWithRefresh(() => generated.removeTeacherSubject(dc(), { id }));
  return result.data;
}

export async function assignTeacherClass(data: {
  organizationId: string;
  branchId: string;
  teacherId: string;
  classId: string;
}) {
  await assertTenantAccess(data);
  await assertClassAccess(data.classId);
  const result = await runMutationWithRefresh(() => generated.assignTeacherClass(dc(), data));
  return result.data;
}

export async function createFeeConfig(data: {
  organizationId: string;
  branchId: string;
  name: string;
  amount: number;
  frequency: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createFeeConfig(dc(), data));
  return result.data;
}

export async function createFeeStructure(data: {
  organizationId: string;
  branchId: string;
  name: string;
  academicYearId?: string | null;
  isActive?: boolean;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createFeeStructure(dc(), {
    organizationId: data.organizationId,
    branchId: data.branchId,
    name: data.name,
    academicYearId: data.academicYearId ?? null,
    isActive: data.isActive ?? true,
  }));
  return result.data;
}

export async function createFeeComponent(data: {
  feeStructureId: string;
  name: string;
  type: string;
  frequency: string;
}) {
  const result = await runMutationWithRefresh(() => generated.createFeeComponent(dc(), data));
  return result.data;
}

export async function createFeeGradeMapping(data: {
  feeStructureId: string;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: number;
}) {
  const result = await runMutationWithRefresh(() => generated.createFeeGradeMapping(dc(), data));
  return result.data;
}

export async function createFeeInstallment(data: {
  feeStructureId: string;
  name: string;
  amount: number;
  dueDate: string;
}) {
  const result = await runMutationWithRefresh(() => generated.createFeeInstallment(dc(), data));
  return result.data;
}

export async function createFeeDiscount(data: {
  studentId: string;
  feeStructureId: string;
  feeComponentId?: string | null;
  discountType: string;
  value: number;
  reason: string;
  appliesTo: string;
}) {
  await assertStudentAccess(data.studentId);
  const result = await runMutationWithRefresh(() => generated.createFeeDiscount(dc(), {
    ...data,
    feeComponentId: data.feeComponentId ?? null,
  }));
  return result.data;
}

export async function createStudentFeeAssignment(data: {
  studentId: string;
  feeStructureId: string;
  totalAmount: number;
  assignedDate: string;
}) {
  await assertStudentAccess(data.studentId);
  const result = await runMutationWithRefresh(() => generated.createStudentFeeAssignment(dc(), data));
  return result.data;
}

export async function createBranchFeeSetting(data: {
  organizationId: string;
  branchId: string;
  reminderOnlyMode: boolean;
  closeRequiresPaid: boolean;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createBranchFeeSetting(dc(), data));
  return result.data;
}

export async function updateBranchFeeSetting(data: {
  branchFeeSettingId: string;
  reminderOnlyMode: boolean;
  closeRequiresPaid: boolean;
}) {
  const result = await runMutationWithRefresh(() => generated.updateBranchFeeSetting(dc(), data));
  return result.data;
}

export async function createNonAcademicFeeItem(data: {
  organizationId: string;
  branchId: string;
  title: string;
  amount: number;
  dueDate: string;
  category: string;
  description?: string | null;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createNonAcademicFeeItem(dc(), {
    ...data,
    description: data.description ?? null,
  }));
  return result.data;
}

export async function createNonAcademicFeeAssignment(data: {
  studentId: string;
  nonAcademicFeeItemId: string;
  totalAmount: number;
  assignedDate: string;
  status?: string;
  statusNote?: string | null;
}) {
  await assertStudentAccess(data.studentId);
  const result = await runMutationWithRefresh(() => generated.createNonAcademicFeeAssignment(dc(), {
    studentId: data.studentId,
    nonAcademicFeeItemId: data.nonAcademicFeeItemId,
    totalAmount: data.totalAmount,
    assignedDate: data.assignedDate,
    status: data.status ?? 'pending',
    statusNote: data.statusNote ?? null,
  }));
  return result.data;
}

export async function updateNonAcademicFeeAssignmentStatus(data: {
  nonAcademicFeeAssignmentId: string;
  status: 'pending' | 'partially_paid' | 'paid' | 'closed';
  paidDate?: string | null;
  statusNote?: string | null;
  closedAt?: string | null;
}) {
  const result = await runMutationWithRefresh(() => generated.updateNonAcademicFeeAssignmentStatus(dc(), {
    nonAcademicFeeAssignmentId: data.nonAcademicFeeAssignmentId,
    status: data.status,
    paidDate: data.paidDate ?? null,
    statusNote: data.statusNote ?? null,
    closedAt: data.closedAt ?? null,
  }));
  return result.data;
}

export async function recordFeePayment(data: {
  studentId: string;
  amountPaid: number;
  paymentDate: string;
  paymentMode: string;
  reference?: string | null;
  feeTitle?: string;
  feeCategory?: string;
  subtotalAmount?: number;
  discountAmount?: number;
  balanceAfterPayment?: number;
  receiptMetadata?: string | null;
  gatewayProvider?: string;
  gatewayOrderId?: string | null;
  gatewayPaymentId?: string | null;
  gatewaySignature?: string | null;
  gatewayExternalReference?: string | null;
  gatewayReceivedAmount?: number | null;
  gatewayStatus?: string;
  gatewayRawPayload?: string | null;
}) {
  const caller = await assertFeeManagerAccess();
  await assertStudentAccess(data.studentId);
  if (!caller.organizationId || !caller.branchId) {
    throw new Error('Missing organization or branch context for receipt generation.');
  }
  if (!Number.isFinite(data.amountPaid) || data.amountPaid <= 0) {
    throw new Error('Payment amount must be greater than zero.');
  }

  const paymentId = crypto.randomUUID();
  const receiptId = crypto.randomUUID();
  const receiptNumber = buildReceiptNumber({
    branchId: caller.branchId,
    paymentDate: data.paymentDate,
    paymentId,
  });
  const subtotalAmount = data.subtotalAmount ?? data.amountPaid;
  const result = await runMutationWithRefresh(() => generated.recordFeePaymentWithReceipt(dc(), {
    paymentId,
    receiptId,
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    studentId: data.studentId,
    amountPaid: data.amountPaid,
    paymentDate: data.paymentDate,
    paymentMode: data.paymentMode,
    reference: data.reference ?? null,
    receiptNumber,
    feeTitle: data.feeTitle?.trim() || 'School Fee',
    feeCategory: data.feeCategory ?? 'academic',
    subtotalAmount,
    discountAmount: data.discountAmount ?? 0,
    balanceAfterPayment: data.balanceAfterPayment ?? 0,
    paymentReference: data.reference ?? null,
    receiptMetadata: data.receiptMetadata ?? null,
    issuedBy: caller.id,
    gatewayProvider: data.gatewayProvider ?? (data.paymentMode.toLowerCase() === 'online' ? 'gateway' : 'offline'),
    gatewayOrderId: data.gatewayOrderId ?? null,
    gatewayPaymentId: data.gatewayPaymentId ?? null,
    gatewaySignature: data.gatewaySignature ?? null,
    gatewayExternalReference: data.gatewayExternalReference ?? data.reference ?? null,
    gatewayExpectedAmount: data.amountPaid,
    gatewayReceivedAmount: data.gatewayReceivedAmount ?? data.amountPaid,
    gatewayCurrency: 'INR',
    gatewayStatus: data.gatewayStatus ?? (data.paymentMode.toLowerCase() === 'online' ? 'pending' : 'not_applicable'),
    gatewayRawPayload: data.gatewayRawPayload ?? null,
  }));
  return result.data;
}

function buildReceiptNumber(args: { branchId: string; paymentDate: string; paymentId: string }) {
  const compactDate = args.paymentDate.replace(/-/g, '');
  const branchToken = args.branchId.replace(/-/g, '').slice(0, 6).toUpperCase();
  const paymentToken = args.paymentId.replace(/-/g, '').slice(0, 10).toUpperCase();
  return `VN-${compactDate}-${branchToken}-${paymentToken}`;
}

export async function markFeeReceiptDownloaded(feeReceiptId: string) {
  const result = await runMutationWithRefresh(() =>
    generated.markFeeReceiptDownloaded(dc(), { feeReceiptId }),
  );
  return result.data;
}

export async function updatePaymentGatewayReconciliation(data: {
  paymentGatewayReconciliationId: string;
  providerOrderId?: string | null;
  providerPaymentId?: string | null;
  providerSignature?: string | null;
  externalReference?: string | null;
  receivedAmount?: number | null;
  status: string;
  rawPayload?: string | null;
}) {
  const caller = await assertFeeManagerAccess();
  const result = await runMutationWithRefresh(() =>
    generated.updatePaymentGatewayReconciliation(dc(), {
      paymentGatewayReconciliationId: data.paymentGatewayReconciliationId,
      providerOrderId: data.providerOrderId ?? null,
      providerPaymentId: data.providerPaymentId ?? null,
      providerSignature: data.providerSignature ?? null,
      externalReference: data.externalReference ?? null,
      receivedAmount: data.receivedAmount ?? null,
      status: data.status,
      rawPayload: data.rawPayload ?? null,
      reconciledBy: caller.id,
      reconciledAt: new Date().toISOString(),
    }),
  );
  return result.data;
}

export async function createFeeReminder(data: {
  studentId: string;
  message: string;
  status: string;
  category?: string;
}) {
  await assertStudentAccess(data.studentId);
  const result = await runMutationWithRefresh(() => generated.createFeeReminder(dc(), {
    studentId: data.studentId,
    message: data.message,
    status: data.status,
    category: data.category ?? 'academic',
  }));
  return result.data;
}

export async function registerDeviceToken(data: {
  userId: string;
  token: string;
  platform?: string;
  deviceId?: string | null;
}) {
  const result = await runMutationWithRefresh(() =>
    generated.registerDeviceToken(dc(), {
      userId: data.userId,
      token: data.token,
      platform: data.platform ?? 'web',
      deviceId: data.deviceId ?? null,
    }),
  );
  return result.data;
}

export async function createNotification(data: {
  userId: string;
  title: string;
  message: string;
  type: string;
  classId?: string | null;
  studentId?: string | null;
  clickAction?: string | null;
  metadata?: string | null;
}) {
  const caller = await requireCurrentUser();
  const organizationId = caller.organizationId;
  const branchId = caller.branchId;
  if (!organizationId || !branchId) {
    throw new Error('Missing organization or branch context for notification.');
  }
  const result = await runMutationWithRefresh(() => generated.createNotification(dc(), {
    organizationId,
    branchId,
    userId: data.userId,
    title: data.title,
    message: data.message,
    type: data.type,
    classId: data.classId ?? null,
    studentId: data.studentId ?? null,
    clickAction: data.clickAction ?? null,
    metadata: data.metadata ?? null,
    createdBy: caller.id,
  }));
  return result.data;
}

export async function createLeaveRequest(data: {
  organizationId: string;
  branchId: string;
  studentId?: string | null;
  classId?: string | null;
  requesterId: string;
  leaveType?: string;
  fromDate: string;
  toDate: string;
  reason: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.createLeaveRequest(dc(), {
    organizationId: data.organizationId,
    branchId: data.branchId,
    studentId: data.studentId ?? null,
    classId: data.classId ?? null,
    requesterId: data.requesterId,
    leaveType: data.leaveType ?? 'student',
    fromDate: data.fromDate,
    toDate: data.toDate,
    reason: data.reason,
  }));
  return result.data;
}

export async function updateLeaveRequestStatus(data: {
  leaveRequestId: string;
  status: 'approved' | 'rejected';
  approverId: string;
  approverComment?: string | null;
}) {
  const result = await runMutationWithRefresh(() => generated.updateLeaveRequestStatus(dc(), {
    leaveRequestId: data.leaveRequestId,
    status: data.status,
    approverId: data.approverId,
    approverComment: data.approverComment ?? null,
  }));
  return result.data;
}

export async function recordLeaveAttendance(data: {
  studentId: string;
  classId: string;
  date: string;
}) {
  await assertStudentAccess(data.studentId);
  await assertClassAccess(data.classId);
  const result = await runMutationWithRefresh(() => generated.recordLeaveAttendance(dc(), data));
  return result.data;
}

export async function createEvent(data: {
  branchId: string;
  title: string;
  description?: string;
  eventDate: string;
}) {
  await assertBranchAccess(data.branchId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createEvent(dc(), {
    organizationId: caller.organizationId!,
    branchId: data.branchId,
    title: data.title,
    eventDate: data.eventDate,
    description: data.description ?? null,
  }));
  return result.data;
}

export async function createStudent(data: {
  organizationId: string;
  branchId: string;
  classId: string;
  parentId?: string;
  name: string;
  dob?: string;
  gender: string;
  category?: string | null;
  admissionNumber: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  parentEmail?: string;
  aadhaarNumber?: string;
  religion?: string | null;
  transferCertificateId?: string;
  previousSchool?: string;
  parentHighestQualification: string;
}) {
  await assertTenantAccess(data);
  const { category: _category, religion: _religion, ...connectorData } = data;
  void _category;
  void _religion;
  const payload = {
    ...connectorData,
    parentId: connectorData.parentId ?? null,
    dob: connectorData.dob ?? null,
    parentEmail: connectorData.parentEmail ?? null,
    aadhaarNumber: connectorData.aadhaarNumber ?? null,
    transferCertificateId: connectorData.transferCertificateId ?? null,
    previousSchool: connectorData.previousSchool ?? null,
  } as Parameters<typeof generated.createStudent>[1];
  const result = await runMutationWithRefresh(() => generated.createStudent(dc(), payload));
  return result.data;
}

export async function updateStudent(data: {
  studentId: string;
  classId: string;
  parentId?: string | null;
  name: string;
  dob?: string | null;
  gender: string;
  category?: string | null;
  admissionNumber: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification: string;
}) {
  await assertStudentAccess(data.studentId);
  await assertClassAccess(data.classId);
  const { category: _category, religion: _religion, ...connectorData } = data;
  void _category;
  void _religion;
  const payload = {
    studentId: connectorData.studentId,
    classId: connectorData.classId,
    parentId: connectorData.parentId ?? null,
    name: connectorData.name,
    dob: connectorData.dob ?? null,
    gender: connectorData.gender,
    admissionNumber: connectorData.admissionNumber,
    fatherName: connectorData.fatherName,
    motherName: connectorData.motherName,
    parentPhone: connectorData.parentPhone,
    parentEmail: connectorData.parentEmail ?? null,
    aadhaarNumber: connectorData.aadhaarNumber ?? null,
    transferCertificateId: connectorData.transferCertificateId ?? null,
    previousSchool: connectorData.previousSchool ?? null,
    parentHighestQualification: connectorData.parentHighestQualification,
  } as Parameters<typeof generated.updateStudent>[1];
  const result = await runMutationWithRefresh(() => generated.updateStudent(dc(), payload));
  return result.data;
}

export async function createStudentLanguageSelection(data: {
  studentId: string;
  languageOptionId: string;
  languageSlot: string;
  classSubjectId?: string | null;
}) {
  await assertStudentAccess(data.studentId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createStudentLanguageSelection(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    studentId: data.studentId,
    languageOptionId: data.languageOptionId,
    languageSlot: data.languageSlot,
    classSubjectId: data.classSubjectId ?? null,
  }));
  return result.data;
}

export async function updateStudentLanguageSelection(data: {
  studentLanguageSelectionId: string;
  languageOptionId: string;
  classSubjectId?: string | null;
}) {
  const result = await runMutationWithRefresh(() => generated.updateStudentLanguageSelection(dc(), {
    studentLanguageSelectionId: data.studentLanguageSelectionId,
    languageOptionId: data.languageOptionId,
    classSubjectId: data.classSubjectId ?? null,
  }));
  return result.data;
}

export async function deleteStudentLanguageSelection(studentLanguageSelectionId: string) {
  const result = await runMutationWithRefresh(() =>
    generated.deleteStudentLanguageSelection(dc(), { studentLanguageSelectionId }),
  );
  return result.data;
}

export async function saveStudentLanguageSelections(data: {
  classId: string;
  studentId: string;
  selections: LanguageSelectionDraft;
}) {
  await assertClassAccess(data.classId);
  await assertStudentAccess(data.studentId);

  const caller = await requireCurrentUser();
  if (!caller.branchId || !caller.organizationId) {
    throw new Error('The signed-in user is not assigned to a tenant.');
  }

  const [setup, studentData] = await Promise.all([
    getPrincipalSetup(caller.branchId),
    getBranchStudents(caller.branchId, undefined, 1200),
  ]);

  const classSubjects = (setup.classSubjects ?? []).filter(
    (subject) => subject.classId === data.classId,
  );
  const subjectById = new Map(classSubjects.map((subject) => [subject.id, subject]));
  const selectedSubjectIds = (['first', 'second', 'third'] as StudentLanguageSlot[])
    .map((slot) => String(data.selections[slot] ?? '').trim())
    .filter(Boolean);

  if (!data.selections.first?.trim()) {
    throw new Error('First language is required.');
  }
  if (!data.selections.second?.trim()) {
    throw new Error('Second language is required.');
  }
  if (new Set(selectedSubjectIds).size !== selectedSubjectIds.length) {
    throw new Error('A student cannot choose the same subject more than once.');
  }

  for (const classSubjectId of selectedSubjectIds) {
    if (!subjectById.has(classSubjectId)) {
      throw new Error('Selected language subject is not available in this class.');
    }
  }

  const selectedSubjectNames = selectedSubjectIds
    .map((classSubjectId) => subjectById.get(classSubjectId)?.subjectName ?? '')
    .filter(Boolean);

  await ensureLanguageOptionsForSubjectNames({
    organizationId: caller.organizationId,
    branchId: caller.branchId,
    existingOptions: setup.languageOptions ?? [],
    subjectNames: selectedSubjectNames,
  });

  const refreshedSetup =
    selectedSubjectNames.length > 0
      ? await getPrincipalSetup(caller.branchId)
      : setup;
  const languageOptionByKey = new Map(
    (refreshedSetup.languageOptions ?? []).map((option) => [
      normalizeSubjectKey(option.name),
      option,
    ]),
  );

  const desiredSelections = (['first', 'second', 'third'] as StudentLanguageSlot[])
    .map((slot) => {
      const classSubjectId = String(data.selections[slot] ?? '').trim();
      if (!classSubjectId) return null;
      const classSubject = subjectById.get(classSubjectId);
      const languageOption = classSubject
        ? languageOptionByKey.get(normalizeSubjectKey(classSubject.subjectName))
        : null;
      if (!classSubject || !languageOption) {
        throw new Error(`Unable to map ${slot} language to a saved subject option.`);
      }
      return {
        slot,
        languageOptionId: languageOption.id,
        classSubjectId,
      };
    })
    .filter((selection): selection is NonNullable<typeof selection> => Boolean(selection));

  const existingBySlot = new Map(
    studentData.studentLanguageSelections
      .filter((selection) => selection.studentId === data.studentId)
      .map((selection) => [selection.languageSlot.toLowerCase(), selection]),
  );
  const desiredSlots = new Set(desiredSelections.map((selection) => selection.slot));

  for (const selection of desiredSelections) {
    const existing = existingBySlot.get(selection.slot);
    if (!existing) {
      await createStudentLanguageSelection({
        studentId: data.studentId,
        languageOptionId: selection.languageOptionId,
        languageSlot: selection.slot,
        classSubjectId: selection.classSubjectId,
      });
      continue;
    }

    if (
      existing.languageOptionId != selection.languageOptionId ||
      (existing.classSubjectId ?? null) != selection.classSubjectId
    ) {
      await updateStudentLanguageSelection({
        studentLanguageSelectionId: existing.id,
        languageOptionId: selection.languageOptionId,
        classSubjectId: selection.classSubjectId,
      });
    }
  }

  for (const existing of existingBySlot.values()) {
    if (desiredSlots.has(existing.languageSlot.toLowerCase() as StudentLanguageSlot)) {
      continue;
    }
    await deleteStudentLanguageSelection(existing.id);
  }

  return getStudentSubjectConfiguration(data.classId);
}

export async function promoteStudent(data: {
  organizationId: string;
  branchId: string;
  studentId: string;
  sourceClassId: string;
  targetClassId: string;
  targetAcademicYearId: string;
  actionDate: string;
  createdBy: string;
  notes?: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.promoteStudent(dc(), {
    ...data,
    notes: data.notes ?? null,
  }));
  return result.data;
}

export async function transferStudent(data: {
  organizationId: string;
  branchId: string;
  studentId: string;
  sourceClassId: string;
  academicYearId: string;
  actionDate: string;
  createdBy: string;
  notes?: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.transferStudent(dc(), {
    ...data,
    notes: data.notes ?? null,
  }));
  return result.data;
}

export async function passoutStudent(data: {
  organizationId: string;
  branchId: string;
  studentId: string;
  sourceClassId: string;
  academicYearId: string;
  actionDate: string;
  createdBy: string;
  notes?: string;
}) {
  await assertTenantAccess(data);
  const result = await runMutationWithRefresh(() => generated.passoutStudent(dc(), {
    ...data,
    notes: data.notes ?? null,
  }));
  return result.data;
}

export async function addHoliday(branchId: string, title: string, date: string, description?: string) {
  await assertBranchAccess(branchId);
  const caller = await requireCurrentUser();
  const { data } = await runMutationWithRefresh(() =>
    generated.addHoliday(dc(), {
      organizationId: caller.organizationId!,
      branchId,
      title,
      date,
      description: description ?? null,
    }),
  );
  return data;
}

export async function deleteTimetableEntry(timetableEntryId: string) {
  const { data } = await runMutationWithRefresh(() =>
    generated.deleteTimetableEntry(dc(), { timetableEntryId }),
  );
  return data;
}

export async function createTimetableEntry(data: {
  classId: string;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: string | null;
  subjectId?: string;
  subject: string;
  teacherId: string;
  topic?: string;
}) {
  await assertClassAccess(data.classId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createTimetableEntry(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    ...data,
    classSubjectId: data.classSubjectId ?? null,
    subjectId: data.subjectId ?? null,
    topic: data.topic ?? null,
  }));
  return result.data;
}

export async function updateTimetableEntry(data: {
  timetableEntryId: string;
  classId: string;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: string | null;
  subjectId?: string | null;
  subject: string;
  teacherId: string;
  topic?: string | null;
}) {
  await assertClassAccess(data.classId);
  await deleteTimetableEntry(data.timetableEntryId);
  return createTimetableEntry({
    classId: data.classId,
    dayOfWeek: data.dayOfWeek,
    periodNumber: data.periodNumber,
    classSubjectId: data.classSubjectId ?? null,
    subjectId: data.subjectId ?? undefined,
    subject: data.subject,
    teacherId: data.teacherId,
    topic: data.topic ?? undefined,
  });
}

export async function createStaffRecord(userId: string, designation: string, isClassTeacher: boolean) {
  const caller = await requireCurrentUser();
  const { data } = await runMutationWithRefresh(() =>
    generated.createStaffRecord(dc(), {
      organizationId: caller.organizationId!,
      branchId: caller.branchId!,
      userId,
      designation,
      isClassTeacher,
    }),
  );
  return data;
}

export async function recordAttendance(studentId: string, classId: string, date: string, status: string) {
  await assertStudentAccess(studentId);
  await assertClassAccess(classId);
  const { data } = await runMutationWithRefresh(() =>
    generated.recordAttendance(dc(), { studentId, classId, date, status }),
  );
  return data;
}

export async function createAssignment(data: {
  classId: string;
  classSubjectId?: string | null;
  subjectId?: string | null;
  title: string;
  description?: string;
  fileUrl?: string;
  dueDate?: string;
}) {
  const caller = await assertClassAccess(data.classId);
  const organizationId = caller.organizationId;
  const branchId = caller.branchId;
  if (!organizationId || !branchId) {
    throw new Error('Missing organization or branch context for assignment.');
  }
  const result = await runMutationWithRefresh(() => generated.createAssignment(dc(), {
    organizationId,
    branchId,
    classId: data.classId,
    classSubjectId: data.classSubjectId ?? null,
    subjectId: data.subjectId ?? null,
    title: data.title,
    description: data.description ?? null,
    fileUrl: data.fileUrl ?? null,
    dueDate: data.dueDate ?? null,
    createdBy: caller.id,
  }));
  return result.data;
}

export async function enterMark(
  classId: string,
  studentId: string,
  subject: string,
  examType: string,
  marks: number,
  maxMarks?: number | null,
  subjectId?: string,
  classSubjectId?: string
) {
  const caller = await assertClassAccess(classId);
  await assertStudentAccess(studentId);
  const organizationId = caller.organizationId;
  const branchId = caller.branchId;
  if (!organizationId || !branchId) {
    throw new Error('Missing organization or branch context for marks.');
  }
  const { data } = await runMutationWithRefresh(() =>
    generated.enterMark(dc(), {
      organizationId,
      branchId,
      classId,
      studentId,
      subject,
      examType,
      marks,
      maxMarks: maxMarks ?? null,
      subjectId: subjectId ?? null,
      classSubjectId: classSubjectId ?? null,
      createdBy: caller.id,
    }),
  );
  return data;
}

export async function createExamSchedule(data: {
  academicYearId: string;
  classId: string;
  classSubjectId?: string | null;
  subjectId?: string | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: string;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
}) {
  const caller = await assertClassAccess(data.classId);
  const organizationId = caller.organizationId;
  const branchId = caller.branchId;
  if (!organizationId || !branchId) throw new Error('Missing organization or branch context.');
  const result = await runMutationWithRefresh(() =>
    generated.createExamSchedule(dc(), {
      organizationId,
      branchId,
      academicYearId: data.academicYearId,
      classId: data.classId,
      classSubjectId: data.classSubjectId ?? null,
      subjectId: data.subjectId ?? null,
      subject: data.subject,
      examType: data.examType,
      examLabel: data.examLabel,
      examDate: data.examDate,
      startTime: data.startTime,
      endTime: data.endTime,
      maxMarks: data.maxMarks ?? null,
      syllabus: data.syllabus?.trim() || null,
      instructions: data.instructions?.trim() || null,
      createdBy: caller.id,
    }),
  );
  return result.data;
}

export async function updateExamSchedule(examScheduleId: string, data: {
  classSubjectId?: string | null;
  subjectId?: string | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: string;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
}) {
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() =>
    generated.updateExamSchedule(dc(), {
      examScheduleId,
      classSubjectId: data.classSubjectId ?? null,
      subjectId: data.subjectId ?? null,
      subject: data.subject,
      examType: data.examType,
      examLabel: data.examLabel,
      examDate: data.examDate,
      startTime: data.startTime,
      endTime: data.endTime,
      maxMarks: data.maxMarks ?? null,
      syllabus: data.syllabus?.trim() || null,
      instructions: data.instructions?.trim() || null,
      updatedBy: caller.id,
    }),
  );
  return result.data;
}

export async function deleteExamSchedule(examScheduleId: string) {
  const caller = await requireCurrentUser();
  if (!['platform_admin', 'administrator', 'principal'].includes(caller.role)) {
    throw new Error('Only admin or principal can delete exam schedules on web.');
  }
  const result = await runMutationWithRefresh(() =>
    generated.deleteExamSchedule(dc(), { examScheduleId }),
  );
  return result.data;
}

export async function createClassWindowEntry(data: {
  classId: string;
  date: string;
  periodNumber: number;
  classSubjectId?: string;
  subjectId?: string;
  subject: string;
  description: string;
  createdBy: string;
}) {
  await assertClassAccess(data.classId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createClassWindowEntry(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    ...data,
    classSubjectId: data.classSubjectId ?? null,
    subjectId: data.subjectId ?? null,
  }));
  return result.data;
}

export async function markNotificationRead(notificationId: string) {
  const { data } = await runMutationWithRefresh(() =>
    generated.markNotificationRead(dc(), { notificationId }),
  );
  return data;
}

// ============================================================
// ATTENDANCE CONFIGURATION
// ============================================================

export async function getAttendanceModeStatus(academicYearId: string) {
  const { academicYear, hasDailyAttendance, hasPeriodAttendance } =
    await assertAttendanceModePermission(academicYearId);
  return buildAttendanceModeStatus({
    academicYearId,
    attendanceMode: normalizeAttendanceModeValue(academicYear.attendanceMode),
    hasDailyAttendance,
    hasPeriodAttendance,
  });
}

export async function setAttendanceMode(academicYearId: string, attendanceMode: AttendanceMode) {
  const { academicYear, hasDailyAttendance, hasPeriodAttendance } =
    await assertAttendanceModePermission(academicYearId);
  const currentMode = normalizeAttendanceModeValue(academicYear.attendanceMode);
  const hasAttendanceData = hasDailyAttendance || hasPeriodAttendance;

  if (hasAttendanceData && currentMode !== attendanceMode) {
    throw new Error(
      'Attendance mode is locked for the current academic year. You can change this only when creating a new academic year.',
    );
  }

  if (currentMode !== attendanceMode) {
    await runMutationWithRefresh(() =>
      generated.setAttendanceMode(dc(), { academicYearId, attendanceMode }),
    );
  }

  return buildAttendanceModeStatus({
    academicYearId,
    attendanceMode,
    hasDailyAttendance,
    hasPeriodAttendance,
  });
}

export async function saveSubjectConfiguration(data: {
  academicYearId: string;
  syllabusId: string;
  classSubjectsByClass: Record<string, string[]>;
}) {
  const caller = await requireCurrentUser();
  const normalizedRole = normalizeRoleValue(caller.role);
  const allowedRoles = new Set(['principal', 'accountant', 'administrator', 'platform_admin', 'admin', 'super_admin']);
  if (!allowedRoles.has(normalizedRole)) {
    throw new Error('Only Principal, Administrator, and Accountant roles can manage subject configuration.');
  }

  const academicYearId = String(data.academicYearId ?? '').trim();
  const syllabusId = String(data.syllabusId ?? '').trim();
  if (!academicYearId) {
    throw new Error('Academic year is required before saving subject configuration.');
  }
  if (!syllabusId) {
    throw new Error('Syllabus board is required before saving subject configuration.');
  }
  if (!caller.branchId) {
    throw new Error('The signed-in user is not assigned to a branch.');
  }
  if (!caller.organizationId) {
    throw new Error('The signed-in user is not assigned to an organization.');
  }
  const branchId = caller.branchId;
  const organizationId = caller.organizationId;
  const [setup, allBranchSubjectsData] = await Promise.all([
    getPrincipalSetup(branchId),
    getAllBranchClassSubjects(branchId),
  ]);
  const allClassSubjects = allBranchSubjectsData.classSubjects ?? [];

  const eligibleClasses = setup.classes.filter(
    (schoolClass) => schoolClass.academicYearId === academicYearId,
  );
  if (eligibleClasses.length === 0) {
    throw new Error('No classes are configured for the selected academic year.');
  }

  const desiredSubjectsByClass = eligibleClasses.reduce<Record<string, string[]>>(
    (acc, schoolClass) => {
      acc[schoolClass.id] = dedupeSubjectNames(
        data.classSubjectsByClass?.[schoolClass.id] ?? [],
      );
      return acc;
    },
    {},
  );

  const emptyClass = eligibleClasses.find(
    (schoolClass) => (desiredSubjectsByClass[schoolClass.id]?.length ?? 0) === 0,
  );
  if (emptyClass) {
    throw new Error(
      `Grade ${emptyClass.grade}-${emptyClass.section.toUpperCase()} needs at least one subject before saving.`,
    );
  }

  const desiredSubjectNames = Array.from(
    new Set(
      eligibleClasses.flatMap(
        (schoolClass) => desiredSubjectsByClass[schoolClass.id] ?? [],
      ),
    ),
  );

  return runWithSuppressedSetupRefresh(async () => {
    const existingConfig = setup.schoolSyllabusConfigs?.find(
      (config) => config.academicYearId === academicYearId
    );

    if (existingConfig) {
      if (existingConfig.syllabusId !== syllabusId) {
        await generated.updateSchoolSyllabusConfig(dc(), {
          id: existingConfig.id,
          syllabusId: syllabusId,
        });
      }
    } else {
      try {
        await generated.createSchoolSyllabusConfig(dc(), {
          organizationId,
          branchId,
          academicYearId: academicYearId,
          syllabusId: syllabusId,
        });
      } catch (err: any) {
        if (err?.message?.includes('ALREADY_EXISTS') || err?.message?.includes('violates SQL unique constraint')) {
          console.warn('SchoolSyllabusConfig already exists (stale cache), ignoring insert constraint.');
        } else {
          throw err;
        }
      }
    }

    await ensureSubjectCatalogEntries({
      organizationId,
      branchId,
      existingSubjects: setup.subjects ?? [],
      subjectNames: desiredSubjectNames,
    });
    await ensureLanguageOptionsForSubjectNames({
      organizationId,
      branchId,
      existingOptions: setup.languageOptions ?? [],
      subjectNames: desiredSubjectNames,
    });

    let insertedSubjectCount = 0;
    let reactivatedSubjectCount = 0;
    let updatedSubjectCount = 0;
    let removedSubjectCount = 0;

    for (const schoolClass of eligibleClasses) {
      const desiredNames = desiredSubjectsByClass[schoolClass.id] ?? [];
      
      // We use ALL subjects (active and inactive) for this specific class
      const existingSubjects = allClassSubjects.filter(
        (subject) => subject.classId === schoolClass.id,
      );
      const existingByKey = new Map(
        existingSubjects.map((subject) => [normalizeSubjectKey(subject.subjectName), subject]),
      );
      const desiredKeys = new Set(desiredNames.map((subjectName) => normalizeSubjectKey(subjectName)));

      for (const subjectName of desiredNames) {
        const key = normalizeSubjectKey(subjectName);
        const existing = existingByKey.get(key);
        if (!existing) {
          await createClassSubject({
            classId: schoolClass.id,
            subjectName,
          });
          insertedSubjectCount += 1;
          continue;
        }

        if (!existing.isActive) {
          // The subject was previously created but deactivated. We must reactivate it to avoid unique constraint!
          await generated.updateClassSubjectState(dc(), {
            classSubjectId: existing.id,
            subjectName: subjectName, // update the name just in case capitalization changed
            isActive: true,
            teacherId: existing.teacherId, // preserve teacher
          });
          reactivatedSubjectCount += 1;
          continue;
        }

        if (existing.subjectName !== subjectName) {
          await renameClassSubject(existing.id, subjectName);
          updatedSubjectCount += 1;
        }
      }

      for (const existing of existingSubjects) {
        if (desiredKeys.has(normalizeSubjectKey(existing.subjectName))) continue;
        await removeClassSubject(existing.id);
        removedSubjectCount += 1;
      }
    }

    return {
      academicYearId,
      syllabusId,
      savedClassCount: eligibleClasses.length,
      activeSubjectCount: desiredSubjectNames.length,
      insertedSubjectCount,
      reactivatedSubjectCount,
      updatedSubjectCount,
      removedSubjectCount,
      duplicateSubjectCount: 0,
    } satisfies SaveSubjectConfigurationResponse;
  });
}

export async function getUserAccessState() {
  const user = await requireCurrentUser();
  return {
    userId: user.id,
    role: normalizeRoleValue(user.role),
    hasEmail: Boolean(String(user.email ?? '').trim()),
    hasPhone: Boolean(String(user.phone ?? '').trim()),
    requiresPasswordSetup: Boolean(user.requiresPasswordSetup),
  };
}

export async function markUserPasswordSetupRequired(userId: string) {
  await assertPasswordSetupManagementPermission(userId);
  await runMutationWithRefresh(() =>
    generated.updateUserPasswordSetupState(dc(), {
      userId,
      requiresPasswordSetup: true,
    }),
  );
  return { userId, requiresPasswordSetup: true };
}

export async function completePasswordSetup() {
  const caller = await requireCurrentUser();
  await runMutationWithRefresh(() =>
    generated.updateUserPasswordSetupState(dc(), {
      userId: caller.id,
      requiresPasswordSetup: false,
    }),
  );
  return { userId: caller.id, requiresPasswordSetup: false };
}

export async function getStudentSubjectConfiguration(classId: string) {
  await assertClassAccess(classId);
  const caller = await requireCurrentUser();
  if (!caller.branchId) {
    throw new Error('The signed-in user is not assigned to a branch.');
  }

  const [setup, studentData] = await Promise.all([
    getPrincipalSetup(caller.branchId),
    getBranchStudents(caller.branchId, undefined, 1200),
  ]);

  const schoolClass = setup.classes.find((item) => item.id === classId);
  if (!schoolClass) {
    throw new Error('Class not found in this branch.');
  }

  const classSubjects = (setup.classSubjects ?? [])
    .filter((subject) => subject.classId === classId)
    .map((subject) => ({
      id: subject.id,
      subjectName: subject.subjectName,
      teacherId: subject.teacherId ?? null,
    }));
  const classStudents = (studentData.students ?? []).filter(
    (student) => student.classId === classId && String(student.status ?? 'active').toLowerCase() === 'active',
  );
  const classSelections = (studentData.studentLanguageSelections ?? []).filter(
    (selection) => selection.student?.classId === classId,
  );

  const students = classStudents.map((student) => {
    const selectedLanguageSubjects = resolveLanguageSubjectIdsForStudent({
      studentId: student.id,
      classSubjects,
      selections: classSelections,
    });
    const effectiveClassSubjectIds = buildEffectiveStudentSubjectIds({
      studentId: student.id,
      classSubjects,
      selections: classSelections,
    });

    return {
      id: student.id,
      name: student.name,
      parentId: student.parentId ?? null,
      admissionNumber: student.admissionNumber ?? '',
      usesCustomSubjects: selectedLanguageSubjects.size > 0,
      configuredClassSubjectIds: Array.from(selectedLanguageSubjects.values()).map((subject) => subject.id),
      effectiveClassSubjectIds,
      firstLanguageClassSubjectId: selectedLanguageSubjects.get('first')?.id ?? '',
      secondLanguageClassSubjectId: selectedLanguageSubjects.get('second')?.id ?? '',
      thirdLanguageClassSubjectId: selectedLanguageSubjects.get('third')?.id ?? '',
      firstLanguageName: selectedLanguageSubjects.get('first')?.subjectName ?? '',
      secondLanguageName: selectedLanguageSubjects.get('second')?.subjectName ?? '',
      thirdLanguageName: selectedLanguageSubjects.get('third')?.subjectName ?? '',
    } satisfies StudentSubjectConfigurationStudent;
  });

  return {
    classId,
    classLabel: `Grade ${schoolClass.grade}-${schoolClass.section.toUpperCase()}`,
    academicYearId: schoolClass.academicYearId,
    classSubjects,
    students,
    hasAnyCustomSelections: students.some((student) => student.usesCustomSubjects),
  } satisfies StudentSubjectConfigurationResponse;
}

export async function saveStudentSubjectConfiguration(data: {
  classId: string;
  studentSubjects: Array<{ studentId: string; classSubjectIds: string[] }>;
}) {
  await assertClassAccess(data.classId);
  throw new Error('Use saveStudentLanguageSelections() for the simplified subject-based language flow.');
}

export async function getParentStudentSubjectView(data: { classId: string; studentId: string }) {
  await assertClassAccess(data.classId);
  const configuration = await getStudentSubjectConfiguration(data.classId);
  return {
    classId: configuration.classId,
    classLabel: configuration.classLabel,
    classSubjects: configuration.classSubjects,
    student:
      configuration.students.find((student) => student.id === data.studentId) ??
      null,
  } satisfies ParentStudentSubjectViewResponse;
}

export async function recordPeriodAttendance(data: {
  studentId: string;
  classId: string;
  date: string;
  periodNumber: number;
  status: string;
  teacherId?: string | null;
}) {
  await assertStudentAccess(data.studentId);
  await assertClassAccess(data.classId);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.recordPeriodAttendance(dc(), {
    organizationId: caller.organizationId!,
    branchId: caller.branchId!,
    ...data,
    teacherId: data.teacherId ?? null,
  }));
  return result.data;
}

export async function getPeriodAttendanceByDate(classId: string, date: string) {
  await assertClassAccess(classId);
  const { data } = await executeFreshQuery<generated.GetPeriodAttendanceByDateData>(
    generated.getPeriodAttendanceByDateRef(dc(), { classId, date }),
  );
  return data;
}

// ============================================================
// ACADEMIC FEE ENTRIES
// ============================================================

export async function getAcademicFeeEntries(branchId: string, academicYearId: string, limit = 500, offset = 0) {
  await assertBranchAccess(branchId);
  const { data } = await executeFreshQuery<generated.GetAcademicFeeEntriesData>(
    generated.getAcademicFeeEntriesRef(dc(), { branchId, academicYearId, limit, offset }),
  );
  return data;
}

export async function createAcademicFeeEntry(data: {
  organizationId: string;
  branchId: string;
  academicYearId: string;
  studentId: string;
  classId?: string | null;
  name: string;
  amount: number;
  dueDate: string;
  createdBy?: string;
}) {
  await assertTenantAccess(data);
  const caller = await requireCurrentUser();
  const result = await runMutationWithRefresh(() => generated.createAcademicFeeEntry(dc(), {
    ...data,
    classId: data.classId ?? null,
    createdBy: data.createdBy ?? caller.id,
  }));
  return result.data;
}

export async function updateAcademicFeeEntryStatus(data: {
  academicFeeEntryId: string;
  status: 'pending' | 'partially_paid' | 'paid' | 'closed';
  paidDate?: string | null;
  statusNote?: string | null;
  closedAt?: string | null;
}) {
  const result = await runMutationWithRefresh(() => generated.updateAcademicFeeEntryStatus(dc(), {
    academicFeeEntryId: data.academicFeeEntryId,
    status: data.status,
    paidDate: data.paidDate ?? null,
    statusNote: data.statusNote ?? null,
    closedAt: data.closedAt ?? null,
  }));
  return result.data;
}

// ============================================================
// STAFF UPDATE / DEACTIVATE  (uses executeMutation until SDK regen)
// ============================================================

export async function updateUser(data: {
  userId: string;
  name: string;
  phone?: string | null;
  role: string;
}) {
  const ref = mutationRef(dc(), 'UpdateUser', {
    userId: data.userId,
    name: data.name,
    phone: data.phone ?? null,
    role: data.role,
  });
  const result = await runMutationWithRefresh(() => executeMutation(ref));
  return result.data;
}

export async function updateStaffRecord(data: {
  staffId: string;
  designation: string;
  isClassTeacher: boolean;
}) {
  const ref = mutationRef(dc(), 'UpdateStaffRecord', data);
  const result = await runMutationWithRefresh(() => executeMutation(ref));
  return result.data;
}

export async function deactivateUser(userId: string) {
  const ref = mutationRef(dc(), 'DeactivateUser', { userId });
  const result = await runMutationWithRefresh(() => executeMutation(ref));
  return result.data;
}
