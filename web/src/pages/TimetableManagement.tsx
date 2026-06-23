import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import {
  createTimetableEntry,
  deleteTimetableEntry,
  getBranchStaff,
  getBranchTimetable,
  getPrincipalSetup,
  runSetupMutationBatch,
  updateTimetableEntry,
  type AcademicYearRecord,
  type ClassRecord,
  type ClassSubjectRecord,
  type StaffRecord,
  type TeacherSubjectRecord,
  type TeacherSubjectAssignmentRecord,
  type TimetableConfigRecord,
  type TimetableStructureConfig,
  type TimetableRecord,
  TIMETABLE_CONFIG_SUBJECT,
} from '../services/dataconnect';
import { useSetupRefresh } from '../hooks/useSetupRefresh';
import { TimetableBulkUploadSection } from './BulkUploadCenter';
import LoadingOverlay from '../components/LoadingOverlay';
import { notifyToast, type ToastType } from '../components/Toast';

type TimetableMode = 'subject' | 'activity';

type DraftCell = {
  classSubjectId: string;
  subjectText: string;
  teacherId: string;
  topic: string;
};

type TimetableGridUpsert = {
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId: string | null;
  subject: string;
  teacherId: string;
  topic: string;
  existing?: TimetableRecord;
};

type PeriodSlot = {
  periodNumber: number;
  label: string;
  startTime: string;
  endTime: string;
};

type BreakConfig = {
  enabled: boolean;
  label: string;
  startTime: string;
  endTime: string;
  afterPeriodNumber: number;
};

type DisplaySlot = {
  key: string;
  kind: 'period' | 'break';
  periodNumber?: number;
  label: string;
  time: string;
};

const DAYS = [
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
];

const DEFAULT_PERIOD_SLOTS: PeriodSlot[] = [
  { periodNumber: 1, label: '1st', startTime: '08:30', endTime: '09:10' },
  { periodNumber: 2, label: '2nd', startTime: '09:10', endTime: '09:50' },
  { periodNumber: 3, label: '3rd', startTime: '10:10', endTime: '10:50' },
  { periodNumber: 4, label: '4th', startTime: '10:50', endTime: '11:30' },
  { periodNumber: 5, label: '5th', startTime: '12:10', endTime: '12:50' },
  { periodNumber: 6, label: '6th', startTime: '12:50', endTime: '13:30' },
];

const EIGHT_PERIOD_SLOTS: PeriodSlot[] = [
  { periodNumber: 1, label: '1st', startTime: '08:30', endTime: '09:10' },
  { periodNumber: 2, label: '2nd', startTime: '09:10', endTime: '09:50' },
  { periodNumber: 3, label: '3rd', startTime: '10:10', endTime: '10:50' },
  { periodNumber: 4, label: '4th', startTime: '10:50', endTime: '11:30' },
  { periodNumber: 5, label: '5th', startTime: '12:10', endTime: '12:50' },
  { periodNumber: 6, label: '6th', startTime: '12:50', endTime: '13:30' },
  { periodNumber: 7, label: '7th', startTime: '13:40', endTime: '14:20' },
  { periodNumber: 8, label: '8th', startTime: '14:20', endTime: '15:00' },
];

const DEFAULT_SHORT_BREAK: BreakConfig = {
  enabled: true,
  label: 'Short Break',
  startTime: '09:50',
  endTime: '10:10',
  afterPeriodNumber: 2,
};

const DEFAULT_LUNCH_BREAK: BreakConfig = {
  enabled: true,
  label: 'Lunch Break',
  startTime: '11:30',
  endTime: '12:10',
  afterPeriodNumber: 4,
};

const ACTIVITY_OPTIONS = [
  'Free Play',
  'Rhymes',
  'Story Session',
  'Art',
  'Music',
  'Dance',
  'Yoga',
  'Outdoor Games',
  'Snack Time',
  'Reading Corner',
  'Creative Work',
  'Circle Time',
];

const SUBJECT_COLORS = [
  '#dbeafe',
  '#dcfce7',
  '#fef3c7',
  '#fae8ff',
  '#ffe4e6',
  '#e0f2fe',
  '#ede9fe',
  '#ffedd5',
  '#ccfbf1',
  '#f3e8ff',
];

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.7)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  padding: 24,
  border: '1px solid rgba(99, 102, 241, 0.15)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.75)',
  color: '#f8fafc',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  color: '#cbd5e1',
  fontSize: 12,
  fontWeight: 800,
  marginBottom: 6,
};

const buttonStyle: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: 12,
  border: 'none',
  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
  color: '#fff',
  fontWeight: 800,
  cursor: 'pointer',
};

function cellKey(dayOfWeek: number, periodNumber: number) {
  return `${dayOfWeek}-${periodNumber}`;
}

function getSubjectColor(subjectName: string) {
  const score = subjectName.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return SUBJECT_COLORS[score % SUBJECT_COLORS.length];
}

function classLabel(schoolClass?: Pick<ClassRecord, 'grade' | 'section'> | null) {
  return schoolClass ? `Grade ${schoolClass.grade}-${schoolClass.section}` : 'Select Class';
}

function gradeScopeLabel(grade?: number | null) {
  return Number.isInteger(grade) ? `Grade ${grade}` : 'Selected grade';
}

function isSyncedClassSubject(subject: ClassSubjectRecord) {
  return !subject.id.startsWith('local-');
}

function ordinalLabel(periodNumber: number) {
  if (periodNumber % 100 >= 11 && periodNumber % 100 <= 13) return `${periodNumber}th`;
  if (periodNumber % 10 === 1) return `${periodNumber}st`;
  if (periodNumber % 10 === 2) return `${periodNumber}nd`;
  if (periodNumber % 10 === 3) return `${periodNumber}rd`;
  return `${periodNumber}th`;
}

function defaultDayPeriodCounts(periodCount: number) {
  return Object.fromEntries(DAYS.map((day) => [day.value, periodCount])) as Record<number, number>;
}

function gradePeriodCount(grade?: number | null) {
  return Number.isInteger(grade) && Number(grade) >= 6 ? 8 : 6;
}

function defaultPeriodSlotsForGrade(grade?: number | null) {
  return EIGHT_PERIOD_SLOTS.slice(0, gradePeriodCount(grade)).map((slot) => ({ ...slot }));
}

function formatSlotRange(slot: Pick<PeriodSlot, 'startTime' | 'endTime'>) {
  if (!slot.startTime && !slot.endTime) return '';
  return `${slot.startTime || '--:--'} - ${slot.endTime || '--:--'}`;
}

function defaultStructureConfig(academicYearId: string, grade?: number | null): TimetableStructureConfig {
  const periodSlots = defaultPeriodSlotsForGrade(grade);
  return {
    academicYearId,
    grade: Number.isInteger(grade) ? grade : null,
    periodSlots,
    dayPeriodCounts: defaultDayPeriodCounts(periodSlots.length),
    shortBreak: DEFAULT_SHORT_BREAK,
    lunchBreak: normalizeBreakConfig(DEFAULT_LUNCH_BREAK, DEFAULT_LUNCH_BREAK, periodSlots.length),
  };
}

function normalizeBreakConfig(
  value: BreakConfig | TimetableStructureConfig['shortBreak'],
  fallback: BreakConfig,
  maxPeriodCount: number,
): BreakConfig {
  return {
    enabled: Boolean(value?.enabled),
    label: String(value?.label ?? fallback.label).trim() || fallback.label,
    startTime: String(value?.startTime ?? fallback.startTime).trim(),
    endTime: String(value?.endTime ?? fallback.endTime).trim(),
    afterPeriodNumber: Math.max(
      0,
      Math.min(
        maxPeriodCount,
        Number.isFinite(Number(value?.afterPeriodNumber))
          ? Number(value?.afterPeriodNumber)
          : fallback.afterPeriodNumber,
      ),
    ),
  };
}

function configToState(config: TimetableStructureConfig) {
  const periodSlots = [...config.periodSlots]
    .sort((left, right) => left.periodNumber - right.periodNumber)
    .map((slot) => ({
      periodNumber: slot.periodNumber,
      label: slot.label,
      startTime: slot.startTime,
      endTime: slot.endTime,
    }));
  const dayPeriodCounts = {
    ...defaultDayPeriodCounts(periodSlots.length),
    ...config.dayPeriodCounts,
  };
  return {
    periodSlots,
    dayPeriodCounts,
    shortBreak: normalizeBreakConfig(config.shortBreak, DEFAULT_SHORT_BREAK, periodSlots.length),
    lunchBreak: normalizeBreakConfig(config.lunchBreak, DEFAULT_LUNCH_BREAK, periodSlots.length),
  };
}

function buildStructureConfig(args: {
  academicYearId: string;
  grade?: number | null;
  periodSlots: PeriodSlot[];
  dayPeriodCounts: Record<number, number>;
  shortBreak: BreakConfig;
  lunchBreak: BreakConfig;
}) {
  return {
    academicYearId: args.academicYearId,
    grade: Number.isInteger(args.grade) ? args.grade : null,
    periodSlots: args.periodSlots.map((slot) => ({
      periodNumber: slot.periodNumber,
      label: slot.label,
      startTime: slot.startTime,
      endTime: slot.endTime,
    })),
    dayPeriodCounts: Object.fromEntries(
      DAYS.map((day) => [String(day.value), args.dayPeriodCounts[day.value] ?? args.periodSlots.length]),
    ),
    shortBreak: normalizeBreakConfig(args.shortBreak, DEFAULT_SHORT_BREAK, args.periodSlots.length),
    lunchBreak: normalizeBreakConfig(args.lunchBreak, DEFAULT_LUNCH_BREAK, args.periodSlots.length),
  } satisfies TimetableStructureConfig;
}

function structureConfigSignature(config: TimetableStructureConfig) {
  return JSON.stringify({
    academicYearId: config.academicYearId,
    grade: config.grade ?? null,
    periodSlots: [...config.periodSlots].sort((left, right) => left.periodNumber - right.periodNumber),
    dayPeriodCounts: Object.fromEntries(
      Object.entries(config.dayPeriodCounts)
        .map(([key, value]) => [key, Number(value)])
        .sort(([left], [right]) => Number(left) - Number(right)),
    ),
    shortBreak: config.shortBreak,
    lunchBreak: config.lunchBreak,
  });
}

function buildDisplaySlots(periodSlots: PeriodSlot[], shortBreak: BreakConfig, lunchBreak: BreakConfig) {
  const slots: DisplaySlot[] = [];
  for (const periodSlot of periodSlots) {
    slots.push({
      key: `period-${periodSlot.periodNumber}`,
      kind: 'period',
      periodNumber: periodSlot.periodNumber,
      label: periodSlot.label,
      time: formatSlotRange(periodSlot),
    });
    if (shortBreak.enabled && shortBreak.afterPeriodNumber === periodSlot.periodNumber) {
      slots.push({
        key: 'break-short',
        kind: 'break',
        label: shortBreak.label,
        time: formatSlotRange(shortBreak),
      });
    }
    if (lunchBreak.enabled && lunchBreak.afterPeriodNumber === periodSlot.periodNumber) {
      slots.push({
        key: 'break-lunch',
        kind: 'break',
        label: lunchBreak.label,
        time: formatSlotRange(lunchBreak),
      });
    }
  }
  return slots;
}

function currentAcademicYearId(years: AcademicYearRecord[]) {
  return years.find((year) => year.isActive)?.id ?? years[0]?.id ?? '';
}

function dedupeClassesForYear(classes: ClassRecord[], academicYearId: string) {
  const seen = new Set<string>();
  return classes
    .filter((schoolClass) => !academicYearId || schoolClass.academicYearId === academicYearId)
    .slice()
    .sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section) || a.id.localeCompare(b.id))
    .filter((schoolClass) => {
      const key = `${schoolClass.grade}-${schoolClass.section.toUpperCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function normalizeSubjectName(value: string | null | undefined) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/&/g, 'and');
}

function canonicalSubjectKey(value: string | null | undefined) {
  const subject = normalizeSubjectName(value);
  if (!subject) return '';
  if (subject.includes('math')) return 'mathematics';
  if (subject.includes('science') || subject === 'evs' || subject.includes('environmental')) return subject.includes('social') ? 'social' : 'science';
  if (subject.includes('social') || subject.includes('history') || subject.includes('geography') || subject.includes('civics')) return 'social';
  if (subject.includes('english')) return 'english';
  if (subject.includes('kannada')) return 'kannada';
  if (subject.includes('hindi')) return 'hindi';
  if (subject.includes('sanskrit')) return 'sanskrit';
  if (subject.includes('art') || subject.includes('craft')) return 'art';
  if (subject.includes('music')) return 'music';
  if (subject.includes('sport') || subject.includes('game') || subject.includes('physical')) return 'sports';
  if (subject === 'gk' || subject.includes('general knowledge')) return 'gk';
  if (subject.includes('computer') || subject.includes('ict')) return 'computer';
  return subject;
}


function normalizedCellText(value: string | null | undefined) {
  return String(value ?? '').trim();
}

function hasDraftCellValue(cell: DraftCell) {
  return Boolean(
    cell.classSubjectId ||
      normalizedCellText(cell.subjectText) ||
      cell.teacherId ||
      normalizedCellText(cell.topic),
  );
}

function timeToMinutes(value: string) {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function validateTimeRange(label: string, startTime: string, endTime: string) {
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);
  if (start == null || end == null) return `${label} needs valid start and end times.`;
  if (start >= end) return `${label} start time must be before end time.`;
  return '';
}

function detectTimeOverlap(config: TimetableStructureConfig) {
  const segments: Array<{ label: string; start: number; end: number }> = [];
  for (const slot of config.periodSlots) {
    const start = timeToMinutes(slot.startTime);
    const end = timeToMinutes(slot.endTime);
    if (start == null || end == null || start >= end) continue;
    segments.push({ label: slot.label, start, end });
  }
  for (const breakConfig of [config.shortBreak, config.lunchBreak]) {
    if (!breakConfig.enabled) continue;
    const start = timeToMinutes(breakConfig.startTime);
    const end = timeToMinutes(breakConfig.endTime);
    if (start == null || end == null || start >= end) continue;
    segments.push({ label: breakConfig.label, start, end });
  }
  const ordered = segments.sort((left, right) => left.start - right.start || left.end - right.end);
  for (let index = 1; index < ordered.length; index += 1) {
    const previous = ordered[index - 1];
    const current = ordered[index];
    if (current.start < previous.end) {
      return `${current.label} overlaps with ${previous.label}. Fix timings before saving.`;
    }
  }
  return '';
}

function validateStructureConfigPayload(config: TimetableStructureConfig) {
  if (!config.academicYearId) return 'Academic year is required before saving period configuration.';
  if (config.periodSlots.length === 0) return 'Add at least one period before saving period configuration.';
  const seenPeriods = new Set<number>();
  for (const slot of config.periodSlots) {
    if (!Number.isInteger(slot.periodNumber) || slot.periodNumber <= 0) return 'Every period needs a valid period number.';
    if (seenPeriods.has(slot.periodNumber)) return `Period ${slot.periodNumber} is duplicated.`;
    seenPeriods.add(slot.periodNumber);
    if (!slot.label.trim()) return `Period ${slot.periodNumber} needs a label.`;
    const timeError = validateTimeRange(slot.label, slot.startTime, slot.endTime);
    if (timeError) return timeError;
  }
  for (const day of DAYS) {
    const count = Number(config.dayPeriodCounts[String(day.value)] ?? 0);
    if (!Number.isInteger(count) || count < 1 || count > config.periodSlots.length) {
      return `${day.label} needs a valid period count.`;
    }
  }
  for (const breakConfig of [config.shortBreak, config.lunchBreak]) {
    if (!breakConfig.enabled) continue;
    if (!breakConfig.label.trim()) return 'Every enabled break needs a label.';
    if (breakConfig.afterPeriodNumber < 0 || breakConfig.afterPeriodNumber > config.periodSlots.length) {
      return `${breakConfig.label} is placed after an invalid period.`;
    }
    const timeError = validateTimeRange(breakConfig.label, breakConfig.startTime, breakConfig.endTime);
    if (timeError) return timeError;
  }
  return detectTimeOverlap(config);
}

function draftCellsSignature(cells: Record<string, DraftCell>) {
  return JSON.stringify(
    Object.entries(cells)
      .filter(([, cell]) => hasDraftCellValue(cell))
      .map(([key, cell]) => ({
        key,
        classSubjectId: cell.classSubjectId || null,
        subjectText: normalizedCellText(cell.subjectText),
        teacherId: cell.teacherId,
        topic: normalizedCellText(cell.topic),
      }))
      .sort((left, right) => left.key.localeCompare(right.key)),
  );
}

export default function TimetableManagement() {
  const { user, hasPermission } = useAuthContext();
  const [entries, setEntries] = useState<TimetableRecord[]>([]);
  const [timetableConfigs, setTimetableConfigs] = useState<TimetableConfigRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [classSubjects, setClassSubjects] = useState<ClassSubjectRecord[]>([]);
  const [teacherSubjects, setTeacherSubjects] = useState<TeacherSubjectRecord[]>([]);
  const [teacherSubjectAssignments, setTeacherSubjectAssignments] = useState<TeacherSubjectAssignmentRecord[]>([]);
  const [staff, setStaff] = useState<StaffRecord[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [mode, setMode] = useState<TimetableMode>('subject');
  const [periodSlots, setPeriodSlots] = useState<PeriodSlot[]>(DEFAULT_PERIOD_SLOTS);
  const [dayPeriodCounts, setDayPeriodCounts] = useState<Record<number, number>>(
    defaultDayPeriodCounts(DEFAULT_PERIOD_SLOTS.length)
  );
  const [shortBreak, setShortBreak] = useState<BreakConfig>(DEFAULT_SHORT_BREAK);
  const [lunchBreak, setLunchBreak] = useState<BreakConfig>(DEFAULT_LUNCH_BREAK);
  const [cells, setCells] = useState<Record<string, DraftCell>>({});
  const [initialCells, setInitialCells] = useState<Record<string, DraftCell>>({});
  const [cellErrors, setCellErrors] = useState<Record<string, string>>({});
  const [initialStructureSignature, setInitialStructureSignature] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'form' | 'grid'>('grid');

  const showToast = useCallback((text: string, type: ToastType = 'info') => {
    setMessage('');
    notifyToast({ message: text, type });
  }, []);

  const selectedClass = useMemo(
    () => classes.find((schoolClass) => schoolClass.id === selectedClassId) ?? null,
    [classes, selectedClassId]
  );

  const selectedAcademicYear = useMemo(
    () => academicYears.find((year) => year.id === selectedClass?.academicYearId) ?? academicYears.find((year) => year.isActive) ?? null,
    [academicYears, selectedClass?.academicYearId]
  );

  const selectedGrade = selectedClass?.grade ?? null;

  const selectedGradeConfig = useMemo(
    () =>
      timetableConfigs.find((config) =>
        config.academicYearId === selectedAcademicYear?.id &&
        config.grade === selectedGrade,
      ) ??
      null,
    [selectedAcademicYear?.id, selectedGrade, timetableConfigs],
  );

  const gradeScopedClasses = useMemo(
    () => classes.filter((schoolClass) =>
      schoolClass.academicYearId === selectedAcademicYear?.id &&
      schoolClass.grade === selectedGrade,
    ),
    [classes, selectedAcademicYear?.id, selectedGrade],
  );

  const teachers = useMemo(
    () => staff.filter((member) => member.user.role === 'teacher' || member.user.role === 'principal'),
    [staff]
  );

  const rawSubjectsForSelectedClass = useMemo(
    () => classSubjects.filter((subject) => subject.classId === selectedClassId),
    [classSubjects, selectedClassId]
  );

  const subjectsForSelectedClass = useMemo(
    () => rawSubjectsForSelectedClass.filter(isSyncedClassSubject),
    [rawSubjectsForSelectedClass]
  );

  const allocatedTeacherIdsByClassSubjectId = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const subject of classSubjects.filter(isSyncedClassSubject)) {
      const ids = map.get(subject.id) ?? new Set<string>();
      if (subject.teacherId) ids.add(subject.teacherId);
      map.set(subject.id, ids);
    }
    for (const assignment of teacherSubjects) {
      if (!assignment.classSubjectId) continue;
      const ids = map.get(assignment.classSubjectId) ?? new Set<string>();
      ids.add(assignment.teacherId);
      map.set(assignment.classSubjectId, ids);
    }
    const subjectsByName = new Map<string, ClassSubjectRecord[]>();
    for (const subject of classSubjects.filter(isSyncedClassSubject)) {
      const key = canonicalSubjectKey(subject.subjectName);
      subjectsByName.set(key, [...(subjectsByName.get(key) ?? []), subject]);
    }
    for (const assignment of teacherSubjectAssignments) {
      const key = canonicalSubjectKey(assignment.subject?.name);
      if (!key) continue;
      for (const subject of subjectsByName.get(key) ?? []) {
        const ids = map.get(subject.id) ?? new Set<string>();
        ids.add(assignment.teacherId);
        map.set(subject.id, ids);
      }
    }
    return map;
  }, [classSubjects, teacherSubjectAssignments, teacherSubjects]);

  const missingSubjectAllocationCount = useMemo(() => {
    const currentYearClassIds = new Set(classes.map((schoolClass) => schoolClass.id));
    return classSubjects
      .filter(isSyncedClassSubject)
      .filter((subject) => currentYearClassIds.has(subject.classId))
      .filter((subject) => (allocatedTeacherIdsByClassSubjectId.get(subject.id)?.size ?? 0) === 0)
      .length;
  }, [allocatedTeacherIdsByClassSubjectId, classSubjects, classes]);

  const hasLocalOnlySubjectsForSelectedClass = rawSubjectsForSelectedClass.length > 0 && subjectsForSelectedClass.length === 0;

  const existingEntriesForClass = useMemo(
    () => entries.filter((entry) => entry.classId === selectedClassId),
    [entries, selectedClassId]
  );

  const classTeacherName = selectedClass?.classTeacher?.name ?? 'Not assigned';

  const displaySlots = useMemo(
    () => buildDisplaySlots(periodSlots, shortBreak, lunchBreak),
    [lunchBreak, periodSlots, shortBreak],
  );

  const isPeriodActiveForDay = (dayOfWeek: number, periodNumber: number) =>
    periodNumber <= (dayPeriodCounts[dayOfWeek] ?? periodSlots.length);

  const currentStructureConfig = useMemo(
    () =>
      selectedAcademicYear
        ? buildStructureConfig({
            academicYearId: selectedAcademicYear.id,
            grade: selectedGrade,
            periodSlots,
            dayPeriodCounts,
            shortBreak,
            lunchBreak,
          })
        : null,
    [dayPeriodCounts, lunchBreak, periodSlots, selectedAcademicYear, selectedGrade, shortBreak],
  );

  const hasExistingGradeConfig = Boolean(selectedGradeConfig);
  const isStructureDirty = Boolean(
    currentStructureConfig &&
      initialStructureSignature &&
      structureConfigSignature(currentStructureConfig) !== initialStructureSignature,
  );
  const structureValidationMessage = useMemo(
    () => currentStructureConfig ? validateStructureConfigPayload(currentStructureConfig) : '',
    [currentStructureConfig],
  );
  const isGridDirty = useMemo(
    () => draftCellsSignature(cells) !== draftCellsSignature(initialCells),
    [cells, initialCells],
  );

  const dependencyMessage = useMemo(() => {
    if (classes.length === 0) return 'Create Classes & Sections before timetable.';
    if (teachers.length === 0) return 'Create Teachers or assign Principal as teacher before timetable.';
    if (mode === 'subject' && hasLocalOnlySubjectsForSelectedClass) return 'Subjects are visible from local backup but are not synced to Data Connect yet. Open Syllabus Configuration and click Save Syllabus Configuration again.';
    if (mode === 'subject' && subjectsForSelectedClass.length === 0) return 'Configure class subjects before using subject-based timetable.';
    return '';
  }, [classes.length, hasLocalOnlySubjectsForSelectedClass, mode, subjectsForSelectedClass.length, teachers.length]);

  const loadData = useCallback(async (options?: { showLoading?: boolean }) => {
    if (!user?.branchId) return;
    const showLoading = options?.showLoading ?? true;
    if (showLoading) setLoading(true);
    try {
      const [timetableData, setupData, staffData] = await Promise.all([
        getBranchTimetable(user.branchId),
        getPrincipalSetup(user.branchId),
        getBranchStaff(user.branchId),
      ]);
      const activeAcademicYearId = currentAcademicYearId(setupData.academicYears);
      const timetableClasses = dedupeClassesForYear(setupData.classes, activeAcademicYearId);
      setEntries(timetableData.timetable);
      setTimetableConfigs(timetableData.timetableConfigs ?? []);
      setClasses(timetableClasses);
      setAcademicYears(setupData.academicYears);
      setClassSubjects(setupData.classSubjects);
      setTeacherSubjects(setupData.teacherSubjects);
      setTeacherSubjectAssignments(setupData.teacherSubjectAssignments ?? []);
      setStaff(staffData.staff);
      setSelectedClassId((current) => timetableClasses.some((schoolClass) => schoolClass.id === current)
        ? current
        : timetableClasses[0]?.id || ''
      );
    } catch (error) {
      console.error(error);
      showToast('Could not load timetable data. Please refresh and try again.', 'error');
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [showToast, user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const refreshTimetableData = useCallback(() => {
    if (saving) return;
    void loadData({ showLoading: false });
  }, [loadData, saving]);

  useSetupRefresh(refreshTimetableData);

  useEffect(() => {
    if (!selectedAcademicYear) return;
    const config = selectedGradeConfig?.structure ?? defaultStructureConfig(selectedAcademicYear.id, selectedGrade);
    const nextState = configToState(config);
    setPeriodSlots(nextState.periodSlots);
    setDayPeriodCounts(nextState.dayPeriodCounts as Record<number, number>);
    setShortBreak(nextState.shortBreak);
    setLunchBreak(nextState.lunchBreak);
    setInitialStructureSignature(structureConfigSignature(config));
  }, [selectedAcademicYear, selectedGrade, selectedGradeConfig]);

  useEffect(() => {
    if (!selectedClassId) {
      setCells({});
      setInitialCells({});
      setCellErrors({});
      return;
    }

    const nextCells: Record<string, DraftCell> = {};
    existingEntriesForClass.forEach((entry) => {
      nextCells[cellKey(entry.dayOfWeek, entry.periodNumber)] = {
        classSubjectId: entry.classSubjectId ?? '',
        subjectText: entry.classSubject?.subjectName ?? entry.subjectRef?.name ?? entry.subject,
        teacherId: entry.teacherId,
        topic: entry.topic ?? '',
      };
    });
    setCells(nextCells);
    setInitialCells(nextCells);
    setCellErrors({});
  }, [existingEntriesForClass, selectedClassId]);

  const updatePeriodSlot = (periodNumber: number, field: 'label' | 'startTime' | 'endTime', value: string) => {
    setPeriodSlots((current) => {
      return current.map((slot) => slot.periodNumber === periodNumber ? { ...slot, [field]: value } : slot);
    });
  };

  const addPeriodSlot = () => {
    setPeriodSlots((current) => {
      const nextPeriodNumber = current.length + 1;
      const next = [
        ...current,
        { periodNumber: nextPeriodNumber, label: ordinalLabel(nextPeriodNumber), startTime: '', endTime: '' },
      ];
      setDayPeriodCounts((counts) => {
        return Object.fromEntries(DAYS.map((day) => [
          day.value,
          Math.min(counts[day.value] ?? current.length, next.length),
        ])) as Record<number, number>;
      });
      return next;
    });
  };

  const removeLastPeriodSlot = () => {
    setPeriodSlots((current) => {
      if (current.length <= 1) return current;
      const next = current.slice(0, -1);
      setDayPeriodCounts((counts) => {
        return Object.fromEntries(DAYS.map((day) => [
          day.value,
          Math.min(counts[day.value] ?? next.length, next.length),
        ])) as Record<number, number>;
      });
      setShortBreak((currentBreak) => ({
        ...currentBreak,
        afterPeriodNumber: Math.min(currentBreak.afterPeriodNumber, next.length),
      }));
      setLunchBreak((currentBreak) => ({
        ...currentBreak,
        afterPeriodNumber: Math.min(currentBreak.afterPeriodNumber, next.length),
      }));
      setCells((currentCells) => {
        const nextCells = { ...currentCells };
        DAYS.forEach((day) => delete nextCells[cellKey(day.value, current.length)]);
        return nextCells;
      });
      return next;
    });
  };

  const updateDayPeriodCount = (dayOfWeek: number, value: number) => {
    const nextValue = Math.max(1, Math.min(value, periodSlots.length));
    setDayPeriodCounts((current) => {
      return { ...current, [dayOfWeek]: nextValue };
    });
    setCells((current) => {
      const next = { ...current };
      periodSlots
        .filter((slot) => slot.periodNumber > nextValue)
        .forEach((slot) => delete next[cellKey(dayOfWeek, slot.periodNumber)]);
      return next;
    });
  };

  const updateBreakConfig = (
    setter: React.Dispatch<React.SetStateAction<BreakConfig>>,
    field: keyof BreakConfig,
    value: string | boolean,
  ) => {
    setter((current) => ({
      ...current,
      [field]:
        field === 'enabled'
          ? Boolean(value)
          : field === 'afterPeriodNumber'
            ? Math.max(0, Math.min(periodSlots.length, Number(value)))
            : value,
    }));
  };

  const updateCell = (dayOfWeek: number, periodNumber: number, patch: Partial<DraftCell>) => {
    const key = cellKey(dayOfWeek, periodNumber);
    const existing = cells[key] ?? {
      classSubjectId: '',
      subjectText: '',
      teacherId: '',
      topic: '',
    };
    const nextCell = { ...existing, ...patch };
    const overlapMessage = teacherOverlapMessage(dayOfWeek, periodNumber, nextCell.teacherId);
    if (overlapMessage) {
      setCellErrors((current) => ({ ...current, [key]: overlapMessage }));
      showToast(overlapMessage, 'error');
      return;
    }
    setCellErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (message.includes('already scheduled')) setMessage('');
    setCells((current) => ({
      ...current,
      [key]: {
        ...(current[key] ?? existing),
        ...patch,
      },
    }));
  };

  const assignedTeachersForSubject = (classSubjectId: string) => {
    const ids = new Set(allocatedTeacherIdsByClassSubjectId.get(classSubjectId) ?? []);
    const subject = classSubjects.find((item) => item.id === classSubjectId);
    if (!subject) return [];

    return teachers.filter((teacher) => ids.has(teacher.user.id));
  };

  const teacherOptionsForCell = (cell: DraftCell) => {
    if (mode === 'activity' || !cell.classSubjectId) return teachers;
    return assignedTeachersForSubject(cell.classSubjectId);
  };

  const teacherOverlapMessage = (dayOfWeek: number, periodNumber: number, teacherId: string) => {
    if (!teacherId) return '';
    const conflict = entries.find((entry) =>
      entry.classId !== selectedClassId &&
      entry.teacherId === teacherId &&
      entry.dayOfWeek === dayOfWeek &&
      entry.periodNumber === periodNumber
    );
    if (!conflict) return '';
    const teacherName = conflict.teacher?.name ?? teachers.find((teacher) => teacher.user.id === teacherId)?.user.name ?? 'Selected teacher';
    const conflictClass = conflict.schoolClass
      ? `Grade ${conflict.schoolClass.grade}-${conflict.schoolClass.section}`
      : 'another class';
    const dayLabel = DAYS.find((day) => day.value === dayOfWeek)?.label ?? 'this day';
    return `${teacherName} is already scheduled in ${conflictClass} on ${dayLabel}, ${ordinalLabel(periodNumber)}.`;
  };

  const configAnchorClassId = useMemo(
    () =>
      gradeScopedClasses[0]?.id ??
      selectedClassId,
    [gradeScopedClasses, selectedClassId],
  );

  const configTeacherId = useMemo(
    () =>
      selectedClass?.classTeacherId ??
      gradeScopedClasses.find((schoolClass) => schoolClass.id === configAnchorClassId)?.classTeacherId ??
      gradeScopedClasses.find((schoolClass) => schoolClass.classTeacherId)?.classTeacherId ??
      teachers[0]?.user.id ??
      '',
    [configAnchorClassId, gradeScopedClasses, selectedClass?.classTeacherId, teachers],
  );

  const saveStructureConfig = async (mode: 'fresh' | 'changes') => {
    if (saving) {
      showToast('Period configuration save is already running. Please wait for it to finish.', 'warning');
      return false;
    }
    if (!canManageTimetable) {
      showToast('Your role does not have permission to save period configuration.', 'error');
      return false;
    }
    if (!selectedAcademicYear || !selectedGrade || !currentStructureConfig) {
      showToast('Select a class and active academic year before saving period configuration.', 'warning');
      return false;
    }
    if (!configAnchorClassId || !configTeacherId) {
      showToast(`Assign at least one teacher for ${gradeScopeLabel(selectedGrade)} before saving period configuration.`, 'warning');
      return false;
    }
    const validationMessage = structureValidationMessage;
    if (validationMessage) {
      showToast(validationMessage, 'error');
      return false;
    }
    if (hasExistingGradeConfig && mode === 'changes' && !isStructureDirty) {
      showToast(`No period changes detected for ${gradeScopeLabel(selectedGrade)}.`, 'info');
      return false;
    }

    setSaving(true);
    try {
      await runSetupMutationBatch(async () => {
        if (selectedGradeConfig) {
          await updateTimetableEntry({
            timetableEntryId: selectedGradeConfig.id,
            classId: configAnchorClassId,
            dayOfWeek: 0,
            periodNumber: 0,
            subject: TIMETABLE_CONFIG_SUBJECT,
            teacherId: configTeacherId,
            topic: JSON.stringify(currentStructureConfig),
          });
        } else {
          await createTimetableEntry({
            classId: configAnchorClassId,
            dayOfWeek: 0,
            periodNumber: 0,
            subject: TIMETABLE_CONFIG_SUBJECT,
            teacherId: configTeacherId,
            topic: JSON.stringify(currentStructureConfig),
          });
        }
        await loadData({ showLoading: false });
      });
      setInitialStructureSignature(structureConfigSignature(currentStructureConfig));
      showToast(
        !selectedGradeConfig
          ? `Submitted fresh period configuration for ${gradeScopeLabel(selectedGrade)}. All sections in this grade now inherit the same period layout.`
          : `Saved period changes for ${gradeScopeLabel(selectedGrade)}. All sections in this grade now use the updated layout.`,
        'success',
      );
      return true;
    } catch (error) {
      console.error(error);
      showToast(`Could not save period configuration for ${gradeScopeLabel(selectedGrade)}. Please try again.`, 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveGrid = async () => {
    if (saving) {
      showToast('Timetable save is already running. Please wait for it to finish.', 'warning');
      return;
    }
    if (!canManageTimetable) {
      showToast('Your role does not have permission to save timetable changes.', 'error');
      return;
    }
    if (!selectedClassId) {
      showToast('Select a class before saving timetable changes.', 'warning');
      return;
    }
    if (!selectedAcademicYear) {
      showToast('Select an active academic year before saving timetable changes.', 'warning');
      return;
    }
    if (dependencyMessage) {
      showToast(dependencyMessage, 'warning');
      return;
    }
    if (isStructureDirty) {
      setActiveTab('form');
      showToast(`Save the period configuration for ${gradeScopeLabel(selectedGrade)} before updating the timetable grid.`, 'warning');
      return;
    }
    if (!isGridDirty) {
      showToast(`No timetable changes detected for ${classLabel(selectedClass)}.`, 'info');
      return;
    }

    const existingBySlot = new Map(
      existingEntriesForClass.map((entry) => [cellKey(entry.dayOfWeek, entry.periodNumber), entry])
    );
    const upserts: TimetableGridUpsert[] = [];
    const deleteTargets = new Map<string, TimetableRecord>();
    const changedKeys = new Set([...Object.keys(cells), ...Object.keys(initialCells)].filter((key) => {
      const currentCell = cells[key] ?? { classSubjectId: '', subjectText: '', teacherId: '', topic: '' };
      const initialCell = initialCells[key] ?? { classSubjectId: '', subjectText: '', teacherId: '', topic: '' };
      return draftCellsSignature({ [key]: currentCell }) !== draftCellsSignature({ [key]: initialCell });
    }));

    for (const key of changedKeys) {
      const [dayOfWeek, periodNumber] = key.split('-').map(Number);
      const day = DAYS.find((item) => item.value === dayOfWeek);
      if (!day || !Number.isInteger(periodNumber)) continue;

      const existing = existingBySlot.get(key);
      const cell = cells[key] ?? {
        classSubjectId: '',
        subjectText: '',
        teacherId: '',
        topic: '',
      };

      if (!isPeriodActiveForDay(dayOfWeek, periodNumber)) {
        if (existing) deleteTargets.set(existing.id, existing);
        continue;
      }

      const subjectName = mode === 'subject'
        ? classSubjects.find((subject) => subject.id === cell.classSubjectId)?.subjectName ?? ''
        : cell.subjectText.trim();
      const hasAnyValue = hasDraftCellValue(cell);
      if (!hasAnyValue) {
        if (existing) deleteTargets.set(existing.id, existing);
        continue;
      }
      if (!subjectName) {
        showToast(`Select a subject/activity for ${day.label}, ${ordinalLabel(periodNumber)}.`, 'warning');
        return;
      }
      if (!cell.teacherId) {
        showToast(`Select a teacher for ${day.label}, ${ordinalLabel(periodNumber)}.`, 'warning');
        return;
      }

      if (mode === 'subject') {
        const assignedTeachers = assignedTeachersForSubject(cell.classSubjectId);
        if (assignedTeachers.length === 0 || !assignedTeachers.some((teacher) => teacher.user.id === cell.teacherId)) {
          showToast(`${subjectName} must have a teaching allocation before saving ${day.label}, ${ordinalLabel(periodNumber)}.`, 'warning');
          return;
        }
      }

      const teacherConflict = entries.find((entry) =>
        entry.classId !== selectedClassId &&
        entry.teacherId === cell.teacherId &&
        entry.dayOfWeek === dayOfWeek &&
        entry.periodNumber === periodNumber
      );
      if (teacherConflict) {
        const conflictClass = teacherConflict.schoolClass
          ? `Grade ${teacherConflict.schoolClass.grade}-${teacherConflict.schoolClass.section}`
          : 'another class';
        const errorMessage = `${teacherConflict.teacher.name} is already scheduled for ${teacherConflict.subject} in ${conflictClass} on ${day.label}, ${ordinalLabel(periodNumber)}.`;
        setCellErrors((current) => ({ ...current, [key]: errorMessage }));
        showToast(errorMessage, 'error');
        return;
      }

      upserts.push({
        dayOfWeek,
        periodNumber,
        classSubjectId: mode === 'subject' ? cell.classSubjectId : null,
        subject: subjectName,
        teacherId: cell.teacherId,
        topic: cell.topic.trim(),
        existing,
      });
    }

    existingEntriesForClass
      .filter((entry) => !isPeriodActiveForDay(entry.dayOfWeek, entry.periodNumber))
      .forEach((entry) => deleteTargets.set(entry.id, entry));

    setSaving(true);
    try {
      await runSetupMutationBatch(async () => {
        await Promise.all(Array.from(deleteTargets.values()).map((entry) => deleteTimetableEntry(entry.id)));

        await Promise.all(upserts.map((operation) => {
          const payload = {
            classId: selectedClassId,
            dayOfWeek: operation.dayOfWeek,
            periodNumber: operation.periodNumber,
            classSubjectId: operation.classSubjectId,
            subject: operation.subject,
            teacherId: operation.teacherId,
            topic: operation.topic || undefined,
          };
          if (operation.existing) {
            return updateTimetableEntry({
              timetableEntryId: operation.existing.id,
              ...payload,
            });
          }
          return createTimetableEntry({
            ...payload,
          });
        }));

        await loadData({ showLoading: false });
      });
      const removedMessage = deleteTargets.size > 0
        ? ` Cleared ${deleteTargets.size} period${deleteTargets.size === 1 ? '' : 's'}.`
        : '';
      showToast(
        `Saved ${upserts.length} timetable change${upserts.length === 1 ? '' : 's'} for ${classLabel(selectedClass)}.${removedMessage}`,
        'success',
      );
      setCellErrors({});
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : '';
      showToast(errorMessage ? `Could not save timetable grid: ${errorMessage}` : 'Could not save timetable grid. Please check duplicate periods and try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const canManageTimetable = hasPermission('manageTimetable');

  const printTimetable = () => {
    window.print();
  };


  // Loading overlay is rendered inside the main return to block all interactions

  const tabButtonStyle = (isActive: boolean): React.CSSProperties => ({
    padding: '10px 20px',
    borderRadius: 12,
    border: 'none',
    background: isActive ? 'linear-gradient(135deg, #2563eb, #4f46e5)' : 'rgba(15,23,42,0.55)',
    color: isActive ? '#fff' : '#94a3b8',
    fontWeight: 800,
    cursor: 'pointer',
    fontSize: 13,
    transition: 'all 0.2s ease',
  });

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <LoadingOverlay visible={loading} message="Loading timetable…" hint="Fetching classes, subjects, and timetable entries." />
      <LoadingOverlay visible={saving} message="Saving timetable…" hint="Updating period configuration and entries." />
      <style>
        {`
          #class-timetable-print .timetable-break-cell,
          #class-timetable-print .timetable-break-head {
            width: 46px;
            min-width: 46px;
            max-width: 46px;
          }
          #class-timetable-print .timetable-break-label {
            writing-mode: vertical-rl;
            transform: rotate(180deg);
            display: inline-block;
            white-space: nowrap;
            letter-spacing: 0;
            line-height: 1;
          }
          @media print {
            @page {
              size: A4 landscape;
              margin: 7mm;
            }
            body * { visibility: hidden; }
            #class-timetable-print, #class-timetable-print * { visibility: visible; }
            html, body {
              width: 297mm;
              height: 210mm;
              overflow: visible !important;
              background: #ffffff !important;
            }
            #class-timetable-print {
              position: absolute;
              left: 0;
              top: 0;
              width: 100% !important;
              background: white !important;
              color: #111827 !important;
              padding: 0 !important;
              border: none !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              overflow: visible !important;
            }
            #class-timetable-print .print-header {
              margin-bottom: 3mm !important;
              gap: 4mm !important;
            }
            #class-timetable-print .print-school-title {
              font-size: 15px !important;
              line-height: 1.1 !important;
            }
            #class-timetable-print .print-meta,
            #class-timetable-print .print-mode {
              font-size: 8px !important;
              line-height: 1.25 !important;
            }
            #class-timetable-print .print-title {
              font-size: 8px !important;
              letter-spacing: 0.4px !important;
            }
            #class-timetable-print .timetable-grid {
              width: 100% !important;
              min-width: 0 !important;
              table-layout: fixed !important;
              border-collapse: collapse !important;
              font-size: 7.5px !important;
              line-height: 1.15 !important;
            }
            #class-timetable-print .timetable-grid th,
            #class-timetable-print .timetable-grid td {
              padding: 2px 3px !important;
              overflow: hidden !important;
              page-break-inside: avoid !important;
            }
            #class-timetable-print .timetable-grid select,
            #class-timetable-print .timetable-grid input {
              appearance: none !important;
              -webkit-appearance: none !important;
              border: none !important;
              background: transparent !important;
              box-shadow: none !important;
              padding: 0 !important;
              min-height: 0 !important;
              height: auto !important;
              font-size: 7px !important;
              line-height: 1.1 !important;
              color: #111827 !important;
              white-space: normal !important;
              text-overflow: clip !important;
            }
            #class-timetable-print .timetable-grid input::placeholder {
              color: transparent !important;
            }
            #class-timetable-print .timetable-grid button {
              display: none !important;
            }
            #class-timetable-print .timetable-break-cell,
            #class-timetable-print .timetable-break-head {
              padding: 1px !important;
              width: 7mm !important;
              min-width: 7mm !important;
              max-width: 7mm !important;
            }
            #class-timetable-print .timetable-break-label {
              writing-mode: vertical-rl !important;
              transform: rotate(180deg);
              display: inline-block;
              white-space: nowrap;
              letter-spacing: 0 !important;
              font-size: 6.5px !important;
              line-height: 1 !important;
            }
            .no-print { display: none !important; }
          }
        `}
      </style>

      {/* ── Page Title ── */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <p style={{ margin: 0, color: '#60a5fa', fontSize: 12, fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase' }}>School timetable sheet</p>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#1e293b', margin: '4px 0 0' }}>Class Timetable</h1>
          <p style={{ color: '#475569', fontSize: 13, fontWeight: 600, margin: '6px 0 0' }}>
            Configure periods and build printable timetables powered by classes, subjects, teachers, and teaching allocations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>

          {canManageTimetable && activeTab === 'form' && (
            <>
              {!hasExistingGradeConfig ? (
                <button
                  type="button"
                  onClick={() => void saveStructureConfig('fresh')}
                  disabled={saving || !currentStructureConfig || Boolean(structureValidationMessage)}
                  style={{
                    ...buttonStyle,
                    background: 'linear-gradient(135deg, #0f766e, #0891b2)',
                    opacity: saving || !currentStructureConfig || structureValidationMessage ? 0.55 : 1,
                  }}
                >
                  {saving ? 'Saving...' : 'Submit Fresh Config'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void saveStructureConfig('changes')}
                  disabled={saving || !isStructureDirty || Boolean(structureValidationMessage)}
                  style={{
                    ...buttonStyle,
                    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                    opacity: saving || !isStructureDirty || structureValidationMessage ? 0.45 : 1,
                  }}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {missingSubjectAllocationCount > 0 && (
        <div className="no-print" style={{ ...cardStyle, color: '#bfdbfe', borderColor: 'rgba(96,165,250,0.35)' }}>
          {missingSubjectAllocationCount} class subject{missingSubjectAllocationCount === 1 ? '' : 's'} still need teacher allocation. Assign teachers in the Subject Setup before filling the timetable grid.
        </div>
      )}
      {dependencyMessage && <div className="no-print" style={{ ...cardStyle, color: '#fde68a', borderColor: 'rgba(245,158,11,0.35)' }}>{dependencyMessage}</div>}

      {/* ── SHARED HEADER: Class, Mode, Year, Teacher ── */}
      <section className="no-print" style={{ ...cardStyle, display: 'grid', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}>
          <div>
            <label style={labelStyle}>Class & Section</label>
            <select value={selectedClassId} onChange={(event) => setSelectedClassId(event.target.value)} style={inputStyle}>
              {classes.map((schoolClass) => (
                <option key={schoolClass.id} value={schoolClass.id}>{classLabel(schoolClass)}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Period Config Scope</label>
            <input value={`${gradeScopeLabel(selectedGrade)} • ${gradeScopedClasses.length} section${gradeScopedClasses.length === 1 ? '' : 's'}`} readOnly style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Timetable Mode</label>
            <select value={mode} onChange={(event) => setMode(event.target.value as TimetableMode)} style={inputStyle}>
              <option value="subject">Subject-based (High School)</option>
              <option value="activity">Activity-based (Pre-school)</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Academic Year</label>
            <input value={selectedAcademicYear?.name ?? 'Not selected'} readOnly style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Class Teacher</label>
            <input value={classTeacherName} readOnly style={inputStyle} />
          </div>
        </div>
      </section>

      {/* ── TAB SWITCHER ── */}
      <div className="no-print" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => setActiveTab('form')} style={tabButtonStyle(activeTab === 'form')}>
          ⚙️ Period Configuration
        </button>
        <button type="button" onClick={() => setActiveTab('grid')} style={tabButtonStyle(activeTab === 'grid')}>
          📋 Grid View
        </button>
      </div>

      {/* ── TAB 1: FORM-BASED PERIOD CONFIG ── */}
      {activeTab === 'form' && (
        <>
          <section className="no-print" style={{ ...cardStyle, display: 'grid', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
                <div>
                  <label style={{ ...labelStyle, marginBottom: 2 }}>Period Times</label>
                  <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
                    {gradeScopeLabel(selectedGrade)} is the source of truth for period count and breaks. Every section in this grade inherits the same setup.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" onClick={addPeriodSlot} style={{ ...buttonStyle, background: 'rgba(37,99,235,0.22)', border: '1px solid rgba(96,165,250,0.4)' }}>
                    Add Period
                  </button>
                  <button type="button" onClick={removeLastPeriodSlot} disabled={periodSlots.length <= 1} style={{ ...buttonStyle, background: 'rgba(15,23,42,0.72)', border: '1px solid rgba(148,163,184,0.25)', opacity: periodSlots.length <= 1 ? 0.55 : 1 }}>
                    Remove Last Period
                  </button>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
                {periodSlots.map((slot) => (
                  <div key={slot.periodNumber} style={{ display: 'grid', gap: 6, padding: 10, borderRadius: 12, background: 'rgba(15,23,42,0.55)' }}>
                    <input value={slot.label} onChange={(event) => updatePeriodSlot(slot.periodNumber, 'label', event.target.value)} style={inputStyle} />
                    <input type="time" value={slot.startTime} onChange={(event) => updatePeriodSlot(slot.periodNumber, 'startTime', event.target.value)} style={inputStyle} />
                    <input type="time" value={slot.endTime} onChange={(event) => updatePeriodSlot(slot.periodNumber, 'endTime', event.target.value)} style={inputStyle} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label style={labelStyle}>Periods Per Day</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 10 }}>
                {DAYS.map((day) => (
                  <div key={day.value} style={{ display: 'grid', gap: 6, padding: 10, borderRadius: 12, background: 'rgba(15,23,42,0.55)' }}>
                    <span style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 900 }}>{day.label}</span>
                    <select
                      value={dayPeriodCounts[day.value] ?? periodSlots.length}
                      onChange={(event) => updateDayPeriodCount(day.value, Number(event.target.value))}
                      style={inputStyle}
                    >
                      {periodSlots.map((slot) => (
                        <option key={slot.periodNumber} value={slot.periodNumber}>
                          {slot.periodNumber} period{slot.periodNumber === 1 ? '' : 's'}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              <p style={{ margin: '8px 0 0', color: '#94a3b8', fontSize: 12 }}>
                Default is 6 periods per day. Reduce a day when needed; higher period numbers become inactive for that day and are removed after the grid is saved.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
              {[
                ['Short Break', shortBreak, setShortBreak] as const,
                ['Lunch Break', lunchBreak, setLunchBreak] as const,
              ].map(([title, config, setter]) => (
                <div key={title} style={{ display: 'grid', gap: 10, padding: 14, borderRadius: 14, background: 'rgba(15,23,42,0.55)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#f8fafc', fontWeight: 800 }}>
                    <input
                      type="checkbox"
                      checked={config.enabled}
                      onChange={(event) => updateBreakConfig(setter, 'enabled', event.target.checked)}
                    />
                    {title}
                  </label>
                  <input
                    value={config.label}
                    onChange={(event) => updateBreakConfig(setter, 'label', event.target.value)}
                    style={inputStyle}
                    placeholder={`${title} label`}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                    <input
                      type="number"
                      min={0}
                      max={periodSlots.length}
                      value={config.afterPeriodNumber}
                      onChange={(event) => updateBreakConfig(setter, 'afterPeriodNumber', event.target.value)}
                      style={inputStyle}
                    />
                    <input
                      type="time"
                      value={config.startTime}
                      onChange={(event) => updateBreakConfig(setter, 'startTime', event.target.value)}
                      style={inputStyle}
                    />
                    <input
                      type="time"
                      value={config.endTime}
                      onChange={(event) => updateBreakConfig(setter, 'endTime', event.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
                    Place after teaching period number {config.afterPeriodNumber || 0}.
                  </p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center', padding: 14, borderRadius: 14, background: 'rgba(15,23,42,0.55)' }}>
              <div>
                <p style={{ margin: 0, color: '#f8fafc', fontSize: 14, fontWeight: 900 }}>
                  {hasExistingGradeConfig ? 'Existing grade config loaded' : 'No saved grade config yet'}
                </p>
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 12 }}>
                  {structureValidationMessage
                    ? structureValidationMessage
                    : hasExistingGradeConfig
                      ? isStructureDirty
                        ? 'Changes detected. Save them before updating the timetable grid.'
                        : 'No changes detected. Save Changes stays disabled until something is edited.'
                      : 'Use Submit Fresh Config to create the first saved layout for this grade.'}
                </p>
              </div>
              <div style={{ color: structureValidationMessage ? '#fecaca' : isStructureDirty ? '#fde68a' : '#86efac', fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                {structureValidationMessage ? 'Overlap / invalid' : isStructureDirty ? 'Unsaved changes' : 'Synced'}
              </div>
            </div>
          </section>

          <TimetableBulkUploadSection onSaved={loadData} />
        </>
      )}

      {/* ── TAB 2: GRID VIEW ── */}
      {activeTab === 'grid' && (
        <section id="class-timetable-print" style={{ ...cardStyle, background: '#ffffff', color: '#111827', overflowX: 'auto' }}>
          <div className="print-header" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 16, alignItems: 'center', marginBottom: 18 }}>
            <div>
              <h2 className="print-school-title" style={{ margin: 0, color: '#111827', fontSize: 24, fontWeight: 900 }}>{user?.organizationName || 'Vidya Nexus School'}</h2>
              <p className="print-meta" style={{ margin: '5px 0 0', color: '#475569', fontSize: 13 }}>
                Class: <strong>{classLabel(selectedClass)}</strong> · Academic Year: <strong>{selectedAcademicYear?.name ?? 'Not selected'}</strong> · Class Teacher: <strong>{classTeacherName}</strong>
              </p>
            </div>
            <div style={{ display: 'grid', justifyItems: 'end', gap: 8, textAlign: 'right' }}>
              <p className="print-title" style={{ margin: 0, color: '#2563eb', fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>Class Timetable</p>
              <p className="print-mode" style={{ margin: '4px 0 0', color: '#64748b', fontSize: 12 }}>{mode === 'activity' ? 'Activity-Based' : 'Subject-Based'}</p>
              <div className="no-print" style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={printTimetable}
                  style={{
                    ...buttonStyle,
                    background: 'linear-gradient(135deg, #0f766e, #0891b2)',
                    borderRadius: 10,
                    padding: '9px 13px',
                  }}
                >
                  Print / Export PDF
                </button>
                {canManageTimetable && (
                  <button
                    type="button"
                    disabled={saving || !isGridDirty}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      void saveGrid();
                    }}
                    style={{
                      ...buttonStyle,
                      borderRadius: 10,
                      padding: '9px 13px',
                      opacity: saving || !isGridDirty ? 0.5 : 1,
                      cursor: saving ? 'wait' : isGridDirty ? 'pointer' : 'not-allowed',
                    }}
                  >
                    {saving ? 'Saving...' : 'Save Timetable Grid'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <table className="timetable-grid" style={{ width: '100%', minWidth: periodSlots.length >= 8 ? 1060 : 920, borderCollapse: 'collapse', tableLayout: 'fixed', border: '2px solid #0f172a' }}>
            <colgroup>
              <col style={{ width: 126 }} />
              {displaySlots.map((slot) => (
                <col key={`col-${slot.key}`} style={{ width: slot.kind === 'break' ? 46 : undefined }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th rowSpan={2} style={{ border: '1px solid #0f172a', background: '#e2e8f0', padding: 10, width: 120, color: '#111827' }}>Day / Period</th>
                {displaySlots.map((slot) => (
                  <th
                    key={slot.key}
                    className={slot.kind === 'break' ? 'timetable-break-head' : undefined}
                    style={{
                      border: '1px solid #0f172a',
                      background: slot.kind === 'break' ? '#e5e7eb' : '#dbeafe',
                      padding: slot.kind === 'break' ? 4 : 8,
                      color: '#111827',
                    }}
                  >
                    {slot.kind === 'break' ? <span className="timetable-break-label">{slot.label}</span> : slot.label}
                  </th>
                ))}
              </tr>
              <tr>
                {displaySlots.map((slot) => (
                  <th
                    key={`${slot.key}-time`}
                    className={slot.kind === 'break' ? 'timetable-break-head' : undefined}
                    style={{
                      border: '1px solid #0f172a',
                      background: slot.kind === 'break' ? '#f3f4f6' : '#eff6ff',
                      padding: slot.kind === 'break' ? 3 : 6,
                      color: '#334155',
                      fontSize: 11,
                    }}
                  >
                    {slot.time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day.value}>
                  <th style={{ border: '1px solid #0f172a', background: '#f8fafc', padding: 10, color: '#111827', textAlign: 'left' }}>{day.label}</th>
                  {displaySlots.map((slot) => (
                    slot.kind === 'break' ? (
                      <td
                        key={`${day.value}-${slot.key}`}
                        className="timetable-break-cell"
                        style={{
                          border: '1px solid #0f172a',
                          background: '#e5e7eb',
                          color: '#374151',
                          fontWeight: 900,
                          textAlign: 'center',
                          textTransform: 'uppercase',
                          letterSpacing: 0,
                          fontSize: 11,
                          padding: 4,
                        }}
                      >
                        <span className="timetable-break-label">{slot.label}</span>
                      </td>
                    ) : (
                      <TimetableCell
                        key={`${day.value}-${slot.key}`}
                        canEdit={canManageTimetable}
                        isActive={isPeriodActiveForDay(day.value, slot.periodNumber ?? 0)}
                        cell={cells[cellKey(day.value, slot.periodNumber ?? 0)]}
                        classSubjects={subjectsForSelectedClass}
                        mode={mode}
                        teachers={teachers}
                        teacherOptionsForCell={teacherOptionsForCell}
                        error={cellErrors[cellKey(day.value, slot.periodNumber ?? 0)]}
                        onChange={(patch) => updateCell(day.value, slot.periodNumber ?? 0, patch)}
                      />
                    )
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

    </div>
  );
}

function TimetableCell({
  canEdit,
  isActive,
  cell,
  classSubjects,
  mode,
  teachers,
  teacherOptionsForCell,
  error,
  onChange,
}: {
  canEdit: boolean;
  isActive: boolean;
  cell?: DraftCell;
  classSubjects: ClassSubjectRecord[];
  mode: TimetableMode;
  teachers: StaffRecord[];
  teacherOptionsForCell: (cell: DraftCell) => StaffRecord[];
  error?: string;
  onChange: (patch: Partial<DraftCell>) => void;
}) {
  const value = cell ?? { classSubjectId: '', subjectText: '', teacherId: '', topic: '' };
  const subjectName = mode === 'subject'
    ? classSubjects.find((subject) => subject.id === value.classSubjectId)?.subjectName ?? value.subjectText
    : value.subjectText;
  const teacherName = teachers.find((teacher) => teacher.user.id === value.teacherId)?.user.name ?? '';

  if (!isActive) {
    return (
      <td style={{ border: '1px solid #0f172a', background: '#f1f5f9', padding: 8, color: '#94a3b8', textAlign: 'center', fontSize: 11, fontWeight: 900 }}>
        No period
      </td>
    );
  }

  if (!canEdit) {
    return (
      <td style={{ border: '1px solid #0f172a', background: subjectName ? getSubjectColor(subjectName) : '#fff', padding: 8, color: '#111827', minHeight: 90 }}>
        <strong>{subjectName || '—'}</strong>
        {teacherName && <div style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>{teacherName}</div>}
        {value.topic && <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>{value.topic}</div>}
      </td>
    );
  }

  const editableCellStyle: React.CSSProperties = {
    border: error ? '2px solid #ef4444' : '1px solid #0f172a',
    background: error ? '#fee2e2' : subjectName ? getSubjectColor(subjectName) : '#fff',
    padding: 6,
    verticalAlign: 'top',
    boxShadow: error ? 'inset 0 0 0 1px #fecaca' : undefined,
  };
  const fieldStyle: React.CSSProperties = {
    ...inputStyle,
    background: error ? '#fff7f7' : 'rgba(255,255,255,0.9)',
    border: error ? '1px solid #f87171' : inputStyle.border,
    color: '#111827',
    padding: 7,
    fontSize: 11,
  };

  return (
    <td style={editableCellStyle}>
      {mode === 'subject' ? (
        <select
          value={value.classSubjectId}
          onChange={(event) => {
            const selected = classSubjects.find((subject) => subject.id === event.target.value);
            const filteredTeachers = teacherOptionsForCell({
              ...value,
              classSubjectId: event.target.value,
              subjectText: selected?.subjectName ?? '',
            });
            const autoTeacherId = selected?.teacherId && filteredTeachers.some((t) => t.user.id === selected.teacherId)
              ? selected.teacherId
              : filteredTeachers.length === 1
                ? filteredTeachers[0].user.id
                : '';
            onChange({
              classSubjectId: event.target.value,
              subjectText: selected?.subjectName ?? '',
              teacherId: autoTeacherId,
              topic: selected ? value.topic : '',
            });
          }}
          style={fieldStyle}
        >
          <option value="">Subject</option>
          {classSubjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.subjectName}</option>)}
        </select>
      ) : (
        <>
          <input
            list="activity-options"
            value={value.subjectText}
            onChange={(event) => onChange({ subjectText: event.target.value })}
            placeholder="Activity"
            style={fieldStyle}
          />
          <datalist id="activity-options">
            {ACTIVITY_OPTIONS.map((activity) => <option key={activity} value={activity} />)}
          </datalist>
        </>
      )}
      {(() => {
        const options = teacherOptionsForCell(value);
        const hasOptions = options.length > 0;
        return (
          <select
            value={value.teacherId}
            onChange={(event) => onChange({ teacherId: event.target.value })}
            disabled={mode === 'subject' && !!value.classSubjectId && !hasOptions}
            style={{
              ...inputStyle,
              background: error ? '#fff7f7' : hasOptions || mode === 'activity' || !value.classSubjectId ? 'rgba(255,255,255,0.9)' : 'rgba(254,202,202,0.5)',
              border: error ? '1px solid #f87171' : inputStyle.border,
              color: hasOptions || mode === 'activity' || !value.classSubjectId ? '#111827' : '#991b1b',
              padding: 7, fontSize: 11, marginTop: 5,
            }}
          >
            {hasOptions || mode === 'activity' || !value.classSubjectId ? (
              <option value="">Teacher</option>
            ) : (
              <option value="">No teacher available</option>
            )}
            {options.map((teacher) => (
              <option key={teacher.user.id} value={teacher.user.id}>{teacher.user.name}</option>
            ))}
          </select>
        );
      })()}
      <input
        value={value.topic}
        onChange={(event) => onChange({ topic: event.target.value })}
        placeholder="Topic (optional)"
        style={{ ...fieldStyle, background: error ? '#fff7f7' : 'rgba(255,255,255,0.88)', marginTop: 5 }}
      />
      {error && (
        <div style={{ marginTop: 6, color: '#991b1b', fontSize: 10, lineHeight: 1.25, fontWeight: 800 }}>
          {error}
        </div>
      )}
      {(value.classSubjectId || value.subjectText || value.teacherId || value.topic) && (
        <button
          type="button"
          onClick={() => onChange({ classSubjectId: '', subjectText: '', teacherId: '', topic: '' })}
          style={{
            width: '100%',
            marginTop: 5,
            border: '1px solid #fecaca',
            background: '#fff1f2',
            color: '#be123c',
            borderRadius: 8,
            padding: '6px 8px',
            fontSize: 11,
            fontWeight: 900,
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
      )}
    </td>
  );
}
