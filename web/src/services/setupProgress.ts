import type { Role } from '../auth/roles';
import type { SetupProgressData } from './schoolApi';

const ALL_SETUP_STEPS = [
  { id: 'academic-year', label: 'Academic Year', path: '/academic-year' },
  { id: 'attendance-config', label: 'Attendance Mode', path: '/attendance-config' },
  { id: 'working-calendar', label: 'Working Calendar', path: '/working-calendar' },
  { id: 'classes', label: 'Classes & Sections', path: '/classes' },
  { id: 'syllabus', label: 'Select Syllabus', path: '/syllabus' },
  { id: 'subjects', label: 'Subject Configuration', path: '/syllabus' },
  { id: 'fees', label: 'Fee Configuration', path: '/fees/config?tab=config' },
  { id: 'timetable', label: 'Timetable', path: '/timetable' },
  { id: 'holidays', label: 'Calendar Setup', path: '/holidays' },
  { id: 'school-calendar', label: 'School Calendar', path: '/school-calendar' },
] as const;

export type SetupStepId = (typeof ALL_SETUP_STEPS)[number]['id'];

export type ComputedSetupStep = (typeof ALL_SETUP_STEPS)[number] & {
  completed: boolean;
  unlocked: boolean;
  help: string;
};

function stepsForRole(role?: Role | null) {
  if (role === 'principal') return ALL_SETUP_STEPS;
  if (role === 'accountant') {
    return ALL_SETUP_STEPS.filter((step) => step.id !== 'school-calendar');
  }
  if (role === 'administrator' || role === 'platform_admin') {
    return ALL_SETUP_STEPS.filter((step) => step.id !== 'holidays');
  }
  return ALL_SETUP_STEPS.filter((step) => step.id !== 'holidays');
}

export function computeSetupProgress(data: SetupProgressData | null, role?: Role | null): ComputedSetupStep[] {
  const setupSteps = stepsForRole(role);
  const academicYears = data?.academicYears ?? [];
  const activeAcademicYears = academicYears.filter((year) => year.isActive);
  const yearsForSetup = activeAcademicYears.length > 0 ? activeAcademicYears : academicYears;
  const activeAcademicYear = yearsForSetup.length > 0;
  const activeAcademicYearIds = new Set(yearsForSetup.map((year) => year.id));
  const activeYearClasses = (data?.classes ?? []).filter((schoolClass) => activeAcademicYearIds.has(schoolClass.academicYearId));
  const hasClasses = activeYearClasses.length > 0;
  const hasSyllabus = (data?.schoolSyllabusConfigs ?? []).some((config) => activeAcademicYearIds.has(config.academicYearId));
  const activeClassSubjects = (data?.classSubjects ?? []).filter((subject) =>
    activeYearClasses.some((schoolClass) => schoolClass.id === subject.classId)
  );
  const hasSubjects =
    activeYearClasses.length > 0 &&
    activeYearClasses.every((schoolClass) => activeClassSubjects.some((subject) => subject.classId === schoolClass.id));

  const hasAttendanceConfig = yearsForSetup.some((year: any) => year.attendanceMode);

  const completedById: Record<SetupStepId, boolean> = {
    'academic-year': activeAcademicYear,
    'attendance-config': hasAttendanceConfig,
    'working-calendar': yearsForSetup.length > 0 && yearsForSetup.every((year) => data?.workingCalendars?.some((calendar) => calendar.academicYearId === year.id)),
    classes: hasClasses,
    syllabus: hasSyllabus,
    subjects: hasSubjects,
    fees:
      (data?.feeStructures?.length ?? 0) > 0 ||
      (data?.feeConfigs?.length ?? 0) > 0 ||
      (data?.nonAcademicFeeItems?.length ?? 0) > 0,
    timetable: (data?.timetable?.length ?? 0) > 0,
    holidays: (data?.holidays?.length ?? 0) > 0,
    'school-calendar': ((data?.holidays?.length ?? 0) + (data?.events?.length ?? 0)) > 0,
  };

  const helpById: Record<SetupStepId, string> = {
    'academic-year': 'Create one active April-March academic year.',
    'attendance-config': 'Choose Per Day or Per Period attendance mode for this academic year.',
    'working-calendar': 'Required: configure working weekdays, holidays and half-days for each active academic year.',
    classes: 'Generate Grade 1-10 and section combinations for the active year.',
    syllabus: 'Select ICSE, CBSE, IGCSE, or Karnataka State for this academic year.',
    subjects: 'Save default or custom subjects for every configured class.',
    fees: 'Configure tuition, transportation, donation, or other school fee heads.',
    timetable: 'Recommended go-live step: build or bulk upload the period-wise timetable.',
    holidays: 'Recommended go-live step: add branch holidays and school events for calendar visibility.',
    'school-calendar': 'Publish holidays and school events so parents see a live school calendar.',
  };

  let previousCompleted = true;
  return setupSteps.map((step) => {
    const unlocked = role === 'principal' || previousCompleted;
    const completed = completedById[step.id];
    previousCompleted = previousCompleted && completed;
    return {
      ...step,
      completed,
      unlocked,
      help: helpById[step.id],
    };
  });
}

export function firstIncompleteSetupStep(data: SetupProgressData | null, role?: Role | null) {
  return computeSetupProgress(data, role).find((step) => !step.completed) ?? null;
}

export function isSetupComplete(data: SetupProgressData | null, role?: Role | null) {
  return computeSetupProgress(data, role).every((step) => step.completed);
}

export function isSetupStepUnlocked(data: SetupProgressData | null, stepId: SetupStepId, role?: Role | null) {
  return computeSetupProgress(data, role).find((step) => step.id === stepId)?.unlocked ?? true;
}
