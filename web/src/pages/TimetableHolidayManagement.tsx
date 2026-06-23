import { useEffect, useMemo, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CalendarRange,
  CheckCircle,
  ClipboardCopy,
  Clock3,
  Cloud,
  Filter,
  Loader2,
  Settings2,
  Plus,
  Upload,
  UploadCloud,
  X,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import Toast, { type ToastType } from '../components/Toast';
import { useAuth } from '../auth/useAuth';

interface TimetableHolidayManagementProps {
  initialTab?: 'timetable' | 'holidays';
}

type PeriodBlockType = 'period' | 'break';

type PeriodBlock = {
  id: string;
  label: string;
  type: PeriodBlockType;
  start: string;
  end: string;
  breakLabel?: string;
};

type PeriodKind = 'Lecture' | 'Lab' | 'Sports' | 'Break' | 'Assembly';

type TimetableCell = {
  subject: string;
  teacher: string;
  periodType: PeriodKind;
  notes?: string;
};

type TimetableMatrix = Record<string, Record<string, Record<string, TimetableCell | null>>>;

type UploadPreviewRow = {
  classSection: string;
  day: string;
  periodLabel: string;
  subject: string;
  teacher: string;
  issues: string[];
};

type HolidayType = 'official' | 'academic' | 'event';

type HolidayRecord = {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  type: HolidayType;
  description: string;
};

type HolidayPreviewRow = HolidayRecord & { issues: string[] };

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const academicYears = [
  { id: '2024-2025', label: '2024 – 2025' },
  { id: '2025-2026', label: '2025 – 2026' },
  { id: '2026-2027', label: '2026 – 2027' },
];

const classSections = [
  { id: 'grade-9-a', label: 'Grade 9 – Section A', grade: 'Grade 9' },
  { id: 'grade-9-b', label: 'Grade 9 – Section B', grade: 'Grade 9' },
  { id: 'grade-10-a', label: 'Grade 10 – Section A', grade: 'Grade 10' },
  { id: 'grade-10-b', label: 'Grade 10 – Section B', grade: 'Grade 10' },
];

const gradeSubjects: Record<string, { name: string; teachers: string[] }[]> = {
  'Grade 9': [
    { name: 'Mathematics', teachers: ['Anita Sharma', 'Rahul Desai'] },
    { name: 'English', teachers: ['Priya Mehta', 'David Joseph'] },
    { name: 'Science', teachers: ['Vikram Rao', 'Sana Iqbal'] },
    { name: 'History', teachers: ['Neha Kulkarni'] },
    { name: 'Physical Education', teachers: ['Sameer Patel'] },
  ],
  'Grade 10': [
    { name: 'Mathematics', teachers: ['Anita Sharma', 'Rahul Desai'] },
    { name: 'English', teachers: ['Priya Mehta', 'David Joseph'] },
    { name: 'Physics', teachers: ['Sana Iqbal'] },
    { name: 'Chemistry', teachers: ['Vikram Rao'] },
    { name: 'Biology', teachers: ['Pooja Menon'] },
    { name: 'Economics', teachers: ['Arvind Sen'] },
  ],
};

const defaultStructure: PeriodBlock[] = [
  { id: 'period-1', label: 'Period 1', type: 'period', start: '09:00', end: '09:40' },
  { id: 'period-2', label: 'Period 2', type: 'period', start: '09:40', end: '10:20' },
  { id: 'short-break', label: 'Short Break', type: 'break', start: '10:20', end: '10:35', breakLabel: 'Short Break' },
  { id: 'period-3', label: 'Period 3', type: 'period', start: '10:35', end: '11:15' },
  { id: 'period-4', label: 'Period 4', type: 'period', start: '11:15', end: '11:55' },
  { id: 'lunch', label: 'Lunch Break', type: 'break', start: '11:55', end: '12:35', breakLabel: 'Lunch Break' },
  { id: 'period-5', label: 'Period 5', type: 'period', start: '12:35', end: '13:15' },
  { id: 'period-6', label: 'Period 6', type: 'period', start: '13:15', end: '13:55' },
];

const createMatrixForStructure = (structure: PeriodBlock[]): TimetableMatrix => {
  const matrix: TimetableMatrix = {};
  classSections.forEach(({ id }) => {
    matrix[id] = {};
    DAYS.forEach((day) => {
      const periods: Record<string, TimetableCell | null> = {};
      structure.forEach((block) => {
        if (block.type === 'period') {
          periods[block.id] = null;
        }
      });
      matrix[id][day] = periods;
    });
  });
  return matrix;
};

const seededMatrix = (): TimetableMatrix => {
  const matrix = createMatrixForStructure(defaultStructure);

  matrix['grade-9-a'].Monday['period-1'] = {
    subject: 'Mathematics',
    teacher: 'Anita Sharma',
    periodType: 'Lecture',
    notes: 'Chapter 5 revision',
  };
  matrix['grade-9-a'].Monday['period-2'] = {
    subject: 'Science',
    teacher: 'Vikram Rao',
    periodType: 'Lab',
  };
  matrix['grade-9-a'].Tuesday['period-3'] = {
    subject: 'English',
    teacher: 'Priya Mehta',
    periodType: 'Lecture',
  };
  matrix['grade-9-b'].Monday['period-1'] = {
    subject: 'Mathematics',
    teacher: 'Anita Sharma',
    periodType: 'Lecture',
  };
  matrix['grade-10-a'].Monday['period-1'] = {
    subject: 'Physics',
    teacher: 'Sana Iqbal',
    periodType: 'Lecture',
  };

  return matrix;
};

const initialHolidayList: HolidayRecord[] = [
  {
    id: 'holiday-1',
    title: 'Diwali Break',
    startDate: '2025-11-01',
    endDate: '2025-11-03',
    type: 'official',
    description: 'Festival of lights celebration across the campus.',
  },
  {
    id: 'holiday-2',
    title: 'Winter Recess',
    startDate: '2025-12-24',
    endDate: '2026-01-02',
    type: 'academic',
    description: 'Academic year mid-term break for students and staff.',
  },
  {
    id: 'holiday-3',
    title: 'Annual Cultural Fest',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    type: 'event',
    description: 'Campus-wide celebration featuring performances and showcases.',
  },
];

const holidayTypeStyles: Record<HolidayType, string> = {
  official: 'bg-blue-100 text-blue-700 border-blue-300',
  academic: 'bg-orange-100 text-orange-700 border-orange-300',
  event: 'bg-green-100 text-green-700 border-green-300',
};

const holidayTypeLabels: Record<HolidayType, string> = {
  official: 'Official',
  academic: 'Academic',
  event: 'Event',
};

const periodKindOptions: PeriodKind[] = ['Lecture', 'Lab', 'Sports', 'Break', 'Assembly'];

const formatDateRange = (start: string, end: string) => {
  if (!start) return '';
  const startDate = new Date(start);
  const endDate = new Date(end);
  const formatter = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: startDate.getFullYear() !== endDate.getFullYear() ? 'numeric' : undefined,
  });
  if (start === end || !end) {
    return formatter.format(startDate);
  }
  return `${formatter.format(startDate)} – ${formatter.format(endDate)}`;
};

const formatDayRange = (start: string, end: string) => {
  if (!start) return '';
  const startDate = new Date(start);
  const endDate = new Date(end);
  const formatter = new Intl.DateTimeFormat('en-IN', { weekday: 'long' });
  if (start === end || !end) {
    return formatter.format(startDate);
  }
  return `${formatter.format(startDate)} – ${formatter.format(endDate)}`;
};

const splitCSVLine = (line: string) => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  if (current.length > 0 || line.endsWith(',')) {
    result.push(current.trim());
  }

  return result;
};
export default function TimetableHolidayManagement({ initialTab = 'timetable' }: TimetableHolidayManagementProps) {
  const { user, hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState<'timetable' | 'holidays'>(initialTab);
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [selectedClassId, setSelectedClassId] = useState(classSections[0]?.id ?? 'grade-9-a');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const [structureByYear, setStructureByYear] = useState<Record<string, PeriodBlock[]>>({
    '2025-2026': defaultStructure,
  });
  const [timetableByYear, setTimetableByYear] = useState<Record<string, TimetableMatrix>>({
    '2025-2026': seededMatrix(),
  });
  const [holidaysByYear, setHolidaysByYear] = useState<Record<string, HolidayRecord[]>>({
    '2025-2026': initialHolidayList,
  });

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [copyModalOpen, setCopyModalOpen] = useState(false);
  const [structureModalOpen, setStructureModalOpen] = useState(false);
  const [editingCell, setEditingCell] = useState<{
    classId: string;
    day: string;
    periodId: string;
  } | null>(null);
  const [cellForm, setCellForm] = useState<TimetableCell>({
    subject: '',
    teacher: '',
    periodType: 'Lecture',
    notes: '',
  });
  const [uploadPreview, setUploadPreview] = useState<UploadPreviewRow[]>([]);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [copyTargetClass, setCopyTargetClass] = useState(classSections[1]?.id ?? 'grade-9-b');
  const [structureDraft, setStructureDraft] = useState<PeriodBlock[]>(defaultStructure);

  const [holidayFilter, setHolidayFilter] = useState<'all' | HolidayType>('all');
  const [holidayModalOpen, setHolidayModalOpen] = useState(false);
  const [editingHolidayId, setEditingHolidayId] = useState<string | null>(null);
  const [bulkImportModalOpen, setBulkImportModalOpen] = useState(false);
  const [holidayForm, setHolidayForm] = useState({
    title: '',
    startDate: '',
    endDate: '',
    type: 'official' as HolidayType,
    description: '',
  });
  const [holidayPreview, setHolidayPreview] = useState<HolidayPreviewRow[]>([]);
  const [holidayImportErrors, setHolidayImportErrors] = useState<string[]>([]);
  const [holidayImportLoading, setHolidayImportLoading] = useState(false);
  const [importTab, setImportTab] = useState<'csv' | 'google'>('csv');
  const [googleSyncForm, setGoogleSyncForm] = useState({ calendarId: '', from: '', to: '' });

  const canManageTimetable =
    user?.role === 'principal' || user?.role === 'accountant' || hasPermission('manageTimetable');
  const canDefineStructure = user?.role === 'principal';
  const canManageHolidays =
    user?.role === 'principal' || user?.role === 'accountant' || hasPermission('manageHolidays');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setStructureByYear((prev) => {
      if (prev[academicYear]) return prev;
      return { ...prev, [academicYear]: defaultStructure };
    });
    setTimetableByYear((prev) => {
      if (prev[academicYear]) return prev;
      return { ...prev, [academicYear]: createMatrixForStructure(defaultStructure) };
    });
    setHolidaysByYear((prev) => {
      if (prev[academicYear]) return prev;
      return { ...prev, [academicYear]: [] };
    });
  }, [academicYear]);

  const structure = structureByYear[academicYear] ?? defaultStructure;
  const timetableMatrix = timetableByYear[academicYear] ?? createMatrixForStructure(structure);
  const holidays = holidaysByYear[academicYear] ?? [];
  const selectedClass = classSections.find((section) => section.id === selectedClassId) ?? classSections[0];

  const emptyMatrix = useMemo(() => createMatrixForStructure(structure), [structure]);

  useEffect(() => {
    setStructureDraft(structure.map((block) => ({ ...block })));
  }, [structure]);

  useEffect(() => {
    if (!timetableMatrix[selectedClassId]) {
      setTimetableByYear((prev) => ({
        ...prev,
        [academicYear]: {
          ...prev[academicYear],
          [selectedClassId]: emptyMatrix[selectedClassId],
        },
      }));
    }
  }, [academicYear, emptyMatrix, selectedClassId, timetableMatrix]);

  const conflictSet = useMemo(() => {
    const assignments = new Map<string, { classId: string; day: string; periodId: string }[]>();

    Object.entries(timetableMatrix).forEach(([classId, days]) => {
      Object.entries(days).forEach(([day, periods]) => {
        Object.entries(periods).forEach(([periodId, cell]) => {
          if (!cell || !cell.teacher) return;
          const key = `${day}|${periodId}|${cell.teacher}`;
          const list = assignments.get(key) ?? [];
          list.push({ classId, day, periodId });
          assignments.set(key, list);
        });
      });
    });

    const set = new Set<string>();
    assignments.forEach((entries) => {
      if (entries.length > 1) {
        entries.forEach((entry) => {
          set.add(`${entry.classId}|${entry.day}|${entry.periodId}`);
        });
      }
    });
    return set;
  }, [timetableMatrix]);

  const teacherConflictForSelection = (teacher: string, day: string, periodId: string, classId: string) => {
    if (!teacher) return false;
    return Object.entries(timetableMatrix).some(([otherClassId, days]) => {
      const entry = days[day]?.[periodId];
      if (!entry || !entry.teacher) return false;
      if (otherClassId === classId) {
        if (editingCell && editingCell.classId === classId && editingCell.day === day && editingCell.periodId === periodId) {
          return false;
        }
      }
      return entry.teacher === teacher && otherClassId !== classId;
    });
  };

  const subjectOptions = useMemo(() => {
    if (!selectedClass) return [] as { name: string; teachers: string[] }[];
    return gradeSubjects[selectedClass.grade] ?? [];
  }, [selectedClass]);

  const teacherOptions = useMemo(() => {
    const subject = subjectOptions.find((item) => item.name === cellForm.subject);
    if (subject) {
      return subject.teachers;
    }
    return Array.from(new Set(subjectOptions.flatMap((item) => item.teachers)));
  }, [cellForm.subject, subjectOptions]);

  const filteredHolidays = useMemo(() => {
    if (holidayFilter === 'all') return holidays;
    return holidays.filter((holiday) => holiday.type === holidayFilter);
  }, [holidayFilter, holidays]);
  const handleClassChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedClassId(event.target.value);
  };

  const handleAcademicYearChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setAcademicYear(event.target.value);
  };

  const openUploadModal = () => {
    setUploadModalOpen(true);
    setUploadPreview([]);
    setUploadErrors([]);
    setUploadLoading(false);
    setIsDragActive(false);
  };

  const closeUploadModal = () => {
    setUploadModalOpen(false);
    setUploadPreview([]);
    setUploadErrors([]);
    setUploadLoading(false);
    setIsDragActive(false);
  };

  const handleUploadFile = async (file: File) => {
    const allowedExtensions = ['.csv'];
    const lower = file.name.toLowerCase();
    const isValid = allowedExtensions.some((ext) => lower.endsWith(ext));

    setUploadPreview([]);
    setUploadErrors([]);

    if (!isValid) {
      setUploadErrors(['Only CSV files are supported. Export your spreadsheet as CSV and try again.']);
      return;
    }

    setUploadLoading(true);

    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
      if (lines.length <= 1) {
        setUploadErrors(['No timetable rows detected in the uploaded file.']);
        return;
      }

      const headers = splitCSVLine(lines[0]).map((header) => header.trim().toLowerCase());
      const requiredHeaders = ['class', 'day', 'period', 'subject', 'teacher'];
      const missing = requiredHeaders.filter((header) => !headers.includes(header));
      if (missing.length > 0) {
        setUploadErrors([`Missing columns: ${missing.join(', ')}`]);
        return;
      }

      const previewRows: UploadPreviewRow[] = [];
      lines.slice(1).forEach((line, index) => {
        const values = splitCSVLine(line);
        if (values.every((value) => value.trim() === '')) return;
        const record: Record<string, string> = {};
        headers.forEach((header, headerIndex) => {
          record[header] = values[headerIndex]?.trim() ?? '';
        });

        const issues: string[] = [];
        requiredHeaders.forEach((header) => {
          if (!record[header]) {
            issues.push(`Missing ${header}`);
          }
        });

        previewRows.push({
          classSection: record.class || `Row ${index + 1}`,
          day: record.day,
          periodLabel: record.period,
          subject: record.subject,
          teacher: record.teacher,
          issues,
        });
      });

      setUploadPreview(previewRows);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleUploadInputChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await handleUploadFile(file);
    }
  };

  const handleUploadDrop = async (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      await handleUploadFile(file);
    }
  };

  const handleUploadDragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragActive(true);
  };

  const handleUploadDragLeave = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragActive(false);
  };

  const confirmUpload = () => {
    setToast({ message: 'Upload queued. You will receive a validation report shortly.', type: 'info' });
    closeUploadModal();
  };

  const openCopyModal = () => {
    setCopyTargetClass(classSections.find((section) => section.id !== selectedClassId)?.id ?? selectedClassId);
    setCopyModalOpen(true);
  };

  const confirmCopyTimetable = () => {
    if (!copyTargetClass || copyTargetClass === selectedClassId) {
      setToast({ message: 'Select a different class-section to copy the timetable.', type: 'warning' });
      return;
    }

    const source = timetableMatrix[selectedClassId];
    if (!source) {
      setToast({ message: 'No timetable entries available to copy.', type: 'warning' });
      return;
    }

    const cloned: Record<string, Record<string, TimetableCell | null>> = {};
    Object.entries(source).forEach(([day, periods]) => {
      const dayClone: Record<string, TimetableCell | null> = {};
      Object.entries(periods).forEach(([periodId, cell]) => {
        dayClone[periodId] = cell ? { ...cell } : null;
      });
      cloned[day] = dayClone;
    });

    setTimetableByYear((prev) => ({
      ...prev,
      [academicYear]: {
        ...prev[academicYear],
        [copyTargetClass]: cloned,
      },
    }));

    setToast({ message: 'Timetable copied successfully.', type: 'success' });
    setCopyModalOpen(false);
  };

  const openStructureModal = () => {
    if (!canDefineStructure) return;
    setStructureDraft(structure.map((block) => ({ ...block })));
    setStructureModalOpen(true);
  };

  const addStructureBlock = (type: PeriodBlockType) => {
    setStructureDraft((prev) => {
      const next = [...prev];
      if (type === 'period') {
        const periodCount = prev.filter((block) => block.type === 'period').length + 1;
        next.push({
          id: `period-${Date.now()}`,
          label: `Period ${periodCount}`,
          type: 'period',
          start: '14:00',
          end: '14:40',
        });
      } else {
        next.push({
          id: `break-${Date.now()}`,
          label: 'Break',
          type: 'break',
          start: '00:00',
          end: '00:00',
          breakLabel: 'Break',
        });
      }
      return next;
    });
  };

  const updateStructureBlock = (blockId: string, patch: Partial<PeriodBlock>) => {
    setStructureDraft((prev) => prev.map((block) => (block.id === blockId ? { ...block, ...patch } : block)));
  };

  const removeStructureBlock = (blockId: string) => {
    setStructureDraft((prev) => {
      const remaining = prev.filter((block) => block.id !== blockId);
      if (remaining.filter((block) => block.type === 'period').length === 0) {
        return prev;
      }
      return remaining;
    });
  };

  const saveStructure = () => {
    setStructureByYear((prev) => ({ ...prev, [academicYear]: structureDraft }));

    setTimetableByYear((prev) => {
      const existing = prev[academicYear] ?? createMatrixForStructure(structureDraft);
      const updated: TimetableMatrix = {};

      classSections.forEach(({ id }) => {
        const classSchedule = existing[id] ?? {};
        const nextDays: Record<string, Record<string, TimetableCell | null>> = {};

        DAYS.forEach((day) => {
          const current = classSchedule[day] ?? {};
          const nextPeriods: Record<string, TimetableCell | null> = {};
          structureDraft.forEach((block) => {
            if (block.type === 'period') {
              nextPeriods[block.id] = current[block.id] ?? null;
            }
          });
          nextDays[day] = nextPeriods;
        });

        updated[id] = nextDays;
      });

      return {
        ...prev,
        [academicYear]: updated,
      };
    });

    setStructureModalOpen(false);
    setToast({ message: 'Timetable structure updated for the academic year.', type: 'success' });
  };

  const handleCellClick = (day: string, periodId: string) => {
    if (!canManageTimetable) return;
    const existingCell = timetableMatrix[selectedClassId]?.[day]?.[periodId] ?? null;
    setEditingCell({ classId: selectedClassId, day, periodId });
    setCellForm({
      subject: existingCell?.subject ?? '',
      teacher: existingCell?.teacher ?? '',
      periodType: existingCell?.periodType ?? 'Lecture',
      notes: existingCell?.notes ?? '',
    });
  };

  const closeEditModal = () => {
    setEditingCell(null);
    setCellForm({ subject: '', teacher: '', periodType: 'Lecture', notes: '' });
  };

  const saveCell = (event: FormEvent) => {
    event.preventDefault();
    if (!editingCell) return;

    setTimetableByYear((prev) => {
      const yearMatrix = prev[academicYear] ?? createMatrixForStructure(structure);
      const classSchedule = yearMatrix[editingCell.classId] ?? {};
      const daySchedule = { ...(classSchedule[editingCell.day] ?? {}) };
      daySchedule[editingCell.periodId] = { ...cellForm };

      return {
        ...prev,
        [academicYear]: {
          ...yearMatrix,
          [editingCell.classId]: {
            ...classSchedule,
            [editingCell.day]: daySchedule,
          },
        },
      };
    });

    setToast({ message: 'Period updated successfully.', type: 'success' });
    closeEditModal();
  };

  const clearCell = () => {
    if (!editingCell) return;
    setTimetableByYear((prev) => {
      const yearMatrix = prev[academicYear] ?? createMatrixForStructure(structure);
      const classSchedule = yearMatrix[editingCell.classId] ?? {};
      const daySchedule = { ...(classSchedule[editingCell.day] ?? {}) };
      daySchedule[editingCell.periodId] = null;

      return {
        ...prev,
        [academicYear]: {
          ...yearMatrix,
          [editingCell.classId]: {
            ...classSchedule,
            [editingCell.day]: daySchedule,
          },
        },
      };
    });

    setToast({ message: 'Period cleared.', type: 'info' });
    closeEditModal();
  };

  const openHolidayModal = (holiday?: HolidayRecord) => {
    if (!canManageHolidays) return;
    if (holiday) {
      setEditingHolidayId(holiday.id);
      setHolidayForm({
        title: holiday.title,
        startDate: holiday.startDate,
        endDate: holiday.endDate,
        type: holiday.type,
        description: holiday.description,
      });
    } else {
      setEditingHolidayId(null);
      setHolidayForm({ title: '', startDate: '', endDate: '', type: 'official', description: '' });
    }
    setHolidayModalOpen(true);
  };

  const closeHolidayModal = () => {
    setHolidayModalOpen(false);
  };

  const submitHoliday = (event: FormEvent) => {
    event.preventDefault();
    if (!holidayForm.title || !holidayForm.startDate || !holidayForm.endDate) {
      setToast({ message: 'Complete all required fields before saving.', type: 'warning' });
      return;
    }

    const nextHoliday: HolidayRecord = {
      id: editingHolidayId ?? `holiday-${Date.now()}`,
      title: holidayForm.title,
      startDate: holidayForm.startDate,
      endDate: holidayForm.endDate,
      type: holidayForm.type,
      description: holidayForm.description,
    };

    setHolidaysByYear((prev) => {
      const current = prev[academicYear] ?? [];
      const filtered = current.filter((holiday) => holiday.id !== nextHoliday.id);
      return {
        ...prev,
        [academicYear]: [...filtered, nextHoliday].sort(
          (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
        ),
      };
    });

    setToast({ message: editingHolidayId ? 'Holiday updated.' : 'Holiday added to calendar.', type: 'success' });
    closeHolidayModal();
  };

  const openImportModal = () => {
    if (!canManageHolidays) return;
    setImportTab('csv');
    setHolidayPreview([]);
    setHolidayImportErrors([]);
    setHolidayImportLoading(false);
    setGoogleSyncForm({ calendarId: '', from: '', to: '' });
    setBulkImportModalOpen(true);
  };

  const closeImportModal = () => {
    setBulkImportModalOpen(false);
    setHolidayPreview([]);
    setHolidayImportErrors([]);
    setHolidayImportLoading(false);
  };

  const handleHolidayFile = async (file: File) => {
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.csv')) {
      setHolidayImportErrors(['Only CSV files are supported for holiday import.']);
      return;
    }

    setHolidayImportLoading(true);
    setHolidayPreview([]);
    setHolidayImportErrors([]);

    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
      if (lines.length <= 1) {
        setHolidayImportErrors(['No holiday rows detected in the uploaded file.']);
        return;
      }

      const headers = splitCSVLine(lines[0]).map((header) => header.trim().toLowerCase());
      const required = ['title', 'start date', 'end date', 'type', 'description'];
      const missing = required.filter((header) => !headers.includes(header));
      if (missing.length > 0) {
        setHolidayImportErrors([`Missing columns: ${missing.join(', ')}`]);
        return;
      }

      const previewRows: HolidayPreviewRow[] = [];
      lines.slice(1).forEach((line) => {
        const values = splitCSVLine(line);
        if (values.every((value) => value.trim() === '')) return;
        const record: Record<string, string> = {};
        headers.forEach((header, index) => {
          record[header] = values[index]?.trim() ?? '';
        });

        const issues: string[] = [];
        required.forEach((header) => {
          if (!record[header]) {
            issues.push(`Missing ${header}`);
          }
        });

        const startDate = new Date(record['start date']);
        const endDate = new Date(record['end date']);
        if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
          issues.push('Invalid date format');
        } else if (startDate > endDate) {
          issues.push('Start date must precede end date');
        }

        const normalizedType = (['official', 'academic', 'event'].includes(record.type?.toLowerCase() ?? '')
          ? (record.type.toLowerCase() as HolidayType)
          : 'event');

        previewRows.push({
          id: `preview-${record.title}-${record['start date']}`,
          title: record.title,
          startDate: record['start date'],
          endDate: record['end date'],
          type: normalizedType,
          description: record.description,
          issues,
        });
      });

      setHolidayPreview(previewRows);
    } finally {
      setHolidayImportLoading(false);
    }
  };

  const confirmHolidayImport = () => {
    setToast({ message: 'Holiday import queued. We will email you the summary.', type: 'info' });
    closeImportModal();
  };

  const confirmGoogleSync = () => {
    if (!googleSyncForm.calendarId) {
      setToast({ message: 'Provide a Google Calendar ID to start syncing.', type: 'warning' });
      return;
    }
    setToast({ message: 'Sync initiated with Google Calendar.', type: 'success' });
    closeImportModal();
  };

  const removeHoliday = (holidayId: string) => {
    if (!canManageHolidays) return;
    setHolidaysByYear((prev) => ({
      ...prev,
      [academicYear]: (prev[academicYear] ?? []).filter((holiday) => holiday.id !== holidayId),
    }));
    setToast({ message: 'Holiday removed.', type: 'info' });
  };
  const conflictCountForClass = Array.from(conflictSet).filter((key) => key.startsWith(`${selectedClassId}|`)).length;

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Academics', href: '/dashboard' },
          { label: 'Timetable & Holidays' },
        ]}
      />

      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Timetable & Holiday Management</h1>
          <p className="text-sm text-gray-500">
            Configure class schedules and mark institution-wide holidays for the selected academic year.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
            <CalendarDays className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-medium uppercase tracking-wide text-gray-400">Academic Year</span>
            <select
              value={academicYear}
              onChange={handleAcademicYearChange}
              className="border-none bg-transparent text-sm font-semibold text-gray-900 focus:outline-none"
            >
              {academicYears.map((year) => (
                <option key={year.id} value={year.id}>
                  {year.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="flex gap-2 rounded-2xl bg-white p-1 shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('timetable')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
            activeTab === 'timetable' ? 'bg-blue-500 text-white shadow-md' : 'text-gray-500 hover:text-blue-600'
          }`}
        >
          <Clock3 className="h-4 w-4" />
          Timetable Configuration
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('holidays')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
            activeTab === 'holidays' ? 'bg-blue-500 text-white shadow-md' : 'text-gray-500 hover:text-blue-600'
          }`}
        >
          <CalendarRange className="h-4 w-4" />
          Holiday Management
        </button>
      </div>

      {activeTab === 'timetable' ? (
        <Card className="space-y-8">
          <section className="grid gap-4 md:grid-cols-3 md:items-center">
            <div className="md:col-span-1">
              <label className="text-xs uppercase tracking-wide text-gray-400">Select Class & Section</label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                  {selectedClass?.grade.replace('Grade', 'G')}
                </span>
                <select
                  value={selectedClassId}
                  onChange={handleClassChange}
                  className="flex-1 border-none bg-transparent text-sm font-semibold text-gray-900 focus:outline-none"
                >
                  {classSections.map((section) => (
                    <option key={section.id} value={section.id}>
                      {section.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="md:col-span-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={openUploadModal}
                disabled={!canManageTimetable}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canManageTimetable
                    ? 'border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100'
                    : 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
                }`}
              >
                <Upload className="h-4 w-4" />
                Upload Timetable
              </button>
              <button
                type="button"
                onClick={openCopyModal}
                disabled={!canManageTimetable}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canManageTimetable
                    ? 'border-blue-200 text-blue-600 hover:bg-blue-50'
                    : 'cursor-not-allowed border-gray-200 text-gray-400'
                }`}
              >
                <ClipboardCopy className="h-4 w-4" />
                Copy Timetable…
              </button>
              <button
                type="button"
                onClick={openStructureModal}
                disabled={!canDefineStructure}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canDefineStructure
                    ? 'border-blue-200 text-blue-600 hover:bg-blue-50'
                    : 'cursor-not-allowed border-gray-200 text-gray-400'
                }`}
              >
                <Settings2 className="h-4 w-4" />
                Define Structure…
              </button>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Weekly Master Grid</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {conflictCountForClass > 0 ? (
                  <span className="flex items-center gap-1 text-red-500">
                    <AlertTriangle className="h-4 w-4" />
                    {conflictCountForClass} conflict{conflictCountForClass > 1 ? 's' : ''} detected
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    No conflicts for this class
                  </span>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <div
                className="min-w-[720px] rounded-2xl border border-gray-200 bg-white text-sm shadow-inner"
              >
                <div
                  className="grid border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500"
                  style={{ gridTemplateColumns: `150px repeat(${structure.length}, minmax(140px, 1fr))` }}
                >
                  <div className="px-4 py-3">Day</div>
                  {structure.map((block) => (
                    <div key={block.id} className="px-3 py-3 text-center">
                      <div className="text-gray-700">{block.label}</div>
                      <div className="text-[11px] font-normal text-gray-400">
                        {block.start} – {block.end}
                      </div>
                    </div>
                  ))}
                </div>

                {DAYS.map((day) => (
                  <div
                    key={day}
                    className="grid border-b last:border-none"
                    style={{ gridTemplateColumns: `150px repeat(${structure.length}, minmax(140px, 1fr))` }}
                  >
                    <div className="bg-gray-50 px-4 py-4 text-sm font-semibold text-gray-700">{day}</div>
                    {structure.map((block) => {
                      if (block.type === 'break') {
                        return (
                          <div
                            key={block.id}
                            className="flex h-full flex-col items-center justify-center gap-1 bg-gray-100 px-3 py-4 text-xs font-semibold text-gray-500"
                          >
                            <span>{block.breakLabel ?? block.label}</span>
                            <span className="text-[10px] font-medium text-gray-400">
                              {block.start} – {block.end}
                            </span>
                          </div>
                        );
                      }

                      const cell = timetableMatrix[selectedClassId]?.[day]?.[block.id] ?? null;
                      const isConflict = conflictSet.has(`${selectedClassId}|${day}|${block.id}`);

                      return (
                        <button
                          key={block.id}
                          type="button"
                          onClick={() => handleCellClick(day, block.id)}
                          disabled={!canManageTimetable}
                          className={`relative flex h-full flex-col justify-between gap-2 px-4 py-3 text-left transition ${
                            canManageTimetable ? 'hover:bg-blue-50' : ''
                          } ${isConflict ? 'border border-red-400 bg-red-50/70' : 'border border-transparent'}`}
                        >
                          <div className="space-y-1">
                            <p className={`text-sm font-semibold ${cell ? 'text-gray-900' : 'text-gray-400'}`}>
                              {cell ? cell.subject : canManageTimetable ? 'Assign subject' : 'Not scheduled'}
                            </p>
                            <p className={`text-xs ${cell ? 'text-gray-500' : 'text-gray-300'}`}>
                              {cell ? cell.teacher : canManageTimetable ? 'Click to allocate' : '—'}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-gray-400">
                            <span className="rounded-full bg-blue-100 px-2 py-0.5 font-medium text-blue-600">
                              {cell ? cell.periodType : 'Lecture'}
                            </span>
                            {cell?.notes && <span className="truncate text-gray-500">{cell.notes}</span>}
                          </div>
                          {isConflict && (
                            <div className="absolute right-3 top-3 flex items-center gap-1 text-xs font-semibold text-red-500">
                              <AlertTriangle className="h-4 w-4" />
                              Conflict
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {!canManageTimetable && (
              <p className="text-sm text-gray-500">
                You have view-only access. Contact the administration team for timetable updates.
              </p>
            )}
          </section>
        </Card>
      ) : (
        <Card className="space-y-8">
          <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Holiday Calendar</h2>
              <p className="text-sm text-gray-500">
                Manage official, academic, and event-based holidays across the institution.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openHolidayModal()}
                disabled={!canManageHolidays}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canManageHolidays
                    ? 'border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100'
                    : 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
                }`}
              >
                <Plus className="h-4 w-4" />
                Add New Holiday
              </button>
              <label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600">
                <Filter className="h-4 w-4 text-blue-500" />
                <span className="text-xs uppercase text-gray-400">Filter by Type</span>
                <select
                  value={holidayFilter}
                  onChange={(event) => setHolidayFilter(event.target.value as 'all' | HolidayType)}
                  className="border-none bg-transparent text-sm font-semibold text-gray-900 focus:outline-none"
                >
                  <option value="all">All</option>
                  <option value="official">Official</option>
                  <option value="academic">Academic</option>
                  <option value="event">Event</option>
                </select>
              </label>
              <button
                type="button"
                onClick={openImportModal}
                disabled={!canManageHolidays}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canManageHolidays
                    ? 'border-blue-200 text-blue-600 hover:bg-blue-50'
                    : 'cursor-not-allowed border-gray-200 text-gray-400'
                }`}
              >
                <UploadCloud className="h-4 w-4" />
                Import from CSV
              </button>
              <button
                type="button"
                onClick={openImportModal}
                disabled={!canManageHolidays}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  canManageHolidays
                    ? 'border-blue-200 text-blue-600 hover:bg-blue-50'
                    : 'cursor-not-allowed border-gray-200 text-gray-400'
                }`}
              >
                <Cloud className="h-4 w-4" />
                Sync from Google Calendar
              </button>
            </div>
          </section>

          <section>
            {filteredHolidays.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center text-sm text-gray-500">
                No holidays recorded for {holidayFilter === 'all' ? 'this academic year' : `${holidayTypeLabels[holidayFilter]} type`}.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredHolidays.map((holiday) => (
                  <div
                    key={holiday.id}
                    className="group rounded-2xl border border-transparent bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{holiday.title}</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {formatDateRange(holiday.startDate, holiday.endDate)}
                          <span className="mx-2 text-gray-300">•</span>
                          {formatDayRange(holiday.startDate, holiday.endDate)}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${holidayTypeStyles[holiday.type]}`}
                      >
                        {holidayTypeLabels[holiday.type]}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">{holiday.description}</p>
                    {canManageHolidays ? (
                      <div className="mt-6 flex justify-end gap-3 text-sm font-semibold">
                        <button
                          type="button"
                          onClick={() => openHolidayModal(holiday)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => removeHoliday(holiday.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <p className="mt-6 text-xs uppercase tracking-wide text-gray-400">View only</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </Card>
      )}

      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Upload Timetable</h3>
                <p className="text-sm text-gray-500">
                  Upload CSV exports for quick timetable population. Each row should include class, day, period, subject, and teacher.
                </p>
              </div>
              <button onClick={closeUploadModal} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <label
                onDrop={handleUploadDrop}
                onDragOver={handleUploadDragOver}
                onDragLeave={handleUploadDragLeave}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
                  isDragActive ? 'border-blue-500 bg-blue-50/50' : 'border-gray-300 bg-gray-50'
                }`}
              >
                <UploadCloud className="h-10 w-10 text-blue-500" />
                <p className="mt-3 text-sm font-semibold text-gray-900">Drag and drop timetable.csv</p>
                <p className="text-xs text-gray-500">Supports CSV with headers: Class, Day, Period, Subject, Teacher</p>
                <input type="file" accept=".csv" className="hidden" onChange={handleUploadInputChange} />
                <span className="mt-4 inline-flex rounded-full bg-blue-500 px-4 py-2 text-xs font-semibold text-white">
                  Browse Files
                </span>
              </label>

              {uploadLoading && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Validating file…
                </div>
              )}

              {uploadErrors.length > 0 && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  <p className="font-semibold">We found some issues:</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {uploadErrors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {uploadPreview.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-900">Preview ({uploadPreview.length} rows)</h4>
                  <div className="max-h-72 overflow-y-auto rounded-xl border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                      <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                        <tr>
                          <th className="px-4 py-2">Class</th>
                          <th className="px-4 py-2">Day</th>
                          <th className="px-4 py-2">Period</th>
                          <th className="px-4 py-2">Subject</th>
                          <th className="px-4 py-2">Teacher</th>
                          <th className="px-4 py-2">Issues</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {uploadPreview.map((row, index) => (
                          <tr key={`${row.classSection}-${index}`} className="hover:bg-gray-50">
                            <td className="px-4 py-2 font-medium text-gray-900">{row.classSection}</td>
                            <td className="px-4 py-2 text-gray-600">{row.day}</td>
                            <td className="px-4 py-2 text-gray-600">{row.periodLabel}</td>
                            <td className="px-4 py-2 text-gray-600">{row.subject}</td>
                            <td className="px-4 py-2 text-gray-600">{row.teacher}</td>
                            <td className="px-4 py-2 text-xs">
                              {row.issues.length === 0 ? (
                                <span className="rounded-full bg-green-100 px-2 py-1 text-green-700">Ready</span>
                              ) : (
                                <div className="space-y-1">
                                  {row.issues.map((issue) => (
                                    <span key={issue} className="block rounded-full bg-red-100 px-2 py-1 text-red-600">
                                      {issue}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeUploadModal}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmUpload}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                disabled={uploadPreview.length === 0}
              >
                Queue Import
              </button>
            </div>
          </div>
        </div>
      )}

      {copyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Copy Timetable</h3>
              <button onClick={() => setCopyModalOpen(false)} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Duplicate the master timetable from <strong>{selectedClass?.label}</strong> to another class-section.
            </p>
            <label className="mt-6 block text-sm font-medium text-gray-700">Select destination</label>
            <select
              value={copyTargetClass}
              onChange={(event) => setCopyTargetClass(event.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              {classSections
                .filter((section) => section.id !== selectedClassId)
                .map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.label}
                  </option>
                ))}
            </select>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setCopyModalOpen(false)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmCopyTimetable}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Copy Timetable
              </button>
            </div>
          </div>
        </div>
      )}

      {structureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Define Timetable Structure</h3>
                <p className="text-sm text-gray-500">
                  Configure the daily period layout, timings, and break names. These settings apply to all classes in the academic year.
                </p>
              </div>
              <button onClick={() => setStructureModalOpen(false)} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {structureDraft.map((block) => (
                <div
                  key={block.id}
                  className="grid gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 md:grid-cols-5"
                >
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {block.type === 'period' ? 'Period Label' : 'Break Name'}
                    </label>
                    <input
                      value={block.type === 'period' ? block.label : block.breakLabel ?? ''}
                      onChange={(event) =>
                        updateStructureBlock(block.id, block.type === 'period' ? { label: event.target.value } : { breakLabel: event.target.value, label: event.target.value })
                      }
                      className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Start</label>
                    <input
                      type="time"
                      value={block.start}
                      onChange={(event) => updateStructureBlock(block.id, { start: event.target.value })}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">End</label>
                    <input
                      type="time"
                      value={block.end}
                      onChange={(event) => updateStructureBlock(block.id, { end: event.target.value })}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end justify-end">
                    <button
                      type="button"
                      onClick={() => removeStructureBlock(block.id)}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addStructureBlock('period')}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                >
                  Add Period
                </button>
                <button
                  type="button"
                  onClick={() => addStructureBlock('break')}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Add Break
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setStructureModalOpen(false)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveStructure}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Save Structure
              </button>
            </div>
          </div>
        </div>
      )}

      {editingCell && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Assign Period</h3>
                <p className="text-sm text-gray-500">
                  {selectedClass?.label} • {editingCell.day} • {structure.find((block) => block.id === editingCell.periodId)?.start} –{' '}
                  {structure.find((block) => block.id === editingCell.periodId)?.end}
                </p>
              </div>
              <button onClick={closeEditModal} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={saveCell}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium text-gray-700">
                  Period Type
                  <select
                    value={cellForm.periodType}
                    onChange={(event) => setCellForm((prev) => ({ ...prev, periodType: event.target.value as PeriodKind }))}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  >
                    {periodKindOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium text-gray-700">
                  Subject
                  <select
                    value={cellForm.subject}
                    onChange={(event) => setCellForm((prev) => ({ ...prev, subject: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  >
                    <option value="">Select subject</option>
                    {subjectOptions.map((subject) => (
                      <option key={subject.name} value={subject.name}>
                        {subject.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="text-sm font-medium text-gray-700">
                Teacher
                <select
                  value={cellForm.teacher}
                  onChange={(event) => setCellForm((prev) => ({ ...prev, teacher: event.target.value }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select teacher</option>
                  {teacherOptions.map((teacher) => (
                    <option key={teacher} value={teacher}>
                      {teacher}
                    </option>
                  ))}
                </select>
              </label>

              <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm">
                {teacherConflictForSelection(cellForm.teacher, editingCell.day, editingCell.periodId, editingCell.classId) ? (
                  <span className="flex items-center gap-2 text-red-600">
                    <AlertTriangle className="h-4 w-4" /> Teacher already assigned to another class in this slot
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-4 w-4" /> Teacher available for this slot
                  </span>
                )}
              </div>

              <label className="block text-sm font-medium text-gray-700">
                Notes (optional)
                <textarea
                  value={cellForm.notes ?? ''}
                  onChange={(event) => setCellForm((prev) => ({ ...prev, notes: event.target.value }))}
                  rows={3}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  placeholder="E.g., Combined class with 9-B"
                />
              </label>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={clearCell}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Clear Period
                </button>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                  >
                    Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {holidayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingHolidayId ? 'Edit Holiday' : 'Add New Holiday'}
              </h3>
              <button onClick={closeHolidayModal} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form className="mt-6 space-y-4" onSubmit={submitHoliday}>
              <label className="block text-sm font-medium text-gray-700">
                Title
                <input
                  value={holidayForm.title}
                  onChange={(event) => setHolidayForm((prev) => ({ ...prev, title: event.target.value }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  placeholder="Eg. Diwali Break"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium text-gray-700">
                  Start Date
                  <input
                    type="date"
                    value={holidayForm.startDate}
                    onChange={(event) => setHolidayForm((prev) => ({ ...prev, startDate: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="text-sm font-medium text-gray-700">
                  End Date
                  <input
                    type="date"
                    value={holidayForm.endDate}
                    onChange={(event) => setHolidayForm((prev) => ({ ...prev, endDate: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </label>
              </div>
              <label className="text-sm font-medium text-gray-700">
                Type
                <select
                  value={holidayForm.type}
                  onChange={(event) => setHolidayForm((prev) => ({ ...prev, type: event.target.value as HolidayType }))}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  <option value="official">Official</option>
                  <option value="academic">Academic</option>
                  <option value="event">Event</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Description
                <textarea
                  value={holidayForm.description}
                  onChange={(event) => setHolidayForm((prev) => ({ ...prev, description: event.target.value }))}
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  placeholder="Add important notes or reminders for staff and parents"
                />
              </label>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeHolidayModal}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  {editingHolidayId ? 'Save Changes' : 'Add Holiday'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {bulkImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Holiday Bulk Actions</h3>
              <button onClick={closeImportModal} className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex gap-2 rounded-xl bg-gray-100 p-1 text-sm font-semibold text-gray-500">
              <button
                type="button"
                onClick={() => setImportTab('csv')}
                className={`flex-1 rounded-lg px-3 py-2 transition ${
                  importTab === 'csv' ? 'bg-white text-blue-600 shadow-sm' : 'hover:text-blue-600'
                }`}
              >
                Import from CSV
              </button>
              <button
                type="button"
                onClick={() => setImportTab('google')}
                className={`flex-1 rounded-lg px-3 py-2 transition ${
                  importTab === 'google' ? 'bg-white text-blue-600 shadow-sm' : 'hover:text-blue-600'
                }`}
              >
                Sync from Google Calendar
              </button>
            </div>

            {importTab === 'csv' ? (
              <div className="mt-6 space-y-6">
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
                  <UploadCloud className="h-10 w-10 text-blue-500" />
                  <p className="mt-3 text-sm font-semibold text-gray-900">Upload holiday.csv</p>
                  <p className="text-xs text-gray-500">Required columns: Title, Start Date, End Date, Type, Description</p>
                  <input type="file" accept=".csv" className="hidden" onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      void handleHolidayFile(file);
                    }
                  }} />
                  <span className="mt-4 inline-flex rounded-full bg-blue-500 px-4 py-2 text-xs font-semibold text-white">
                    Browse Files
                  </span>
                </label>

                {holidayImportLoading && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing file…
                  </div>
                )}

                {holidayImportErrors.length > 0 && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    <p className="font-semibold">Issues detected</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {holidayImportErrors.map((error) => (
                        <li key={error}>{error}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {holidayPreview.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-900">Import preview ({holidayPreview.length} entries)</h4>
                    <div className="max-h-64 overflow-y-auto rounded-xl border border-gray-200">
                      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                          <tr>
                            <th className="px-4 py-2">Title</th>
                            <th className="px-4 py-2">Date Range</th>
                            <th className="px-4 py-2">Type</th>
                            <th className="px-4 py-2">Issues</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {holidayPreview.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50">
                              <td className="px-4 py-2 font-medium text-gray-900">{row.title}</td>
                              <td className="px-4 py-2 text-gray-600">
                                {formatDateRange(row.startDate, row.endDate)}
                              </td>
                              <td className="px-4 py-2 text-gray-600">{holidayTypeLabels[row.type]}</td>
                              <td className="px-4 py-2 text-xs">
                                {row.issues.length === 0 ? (
                                  <span className="rounded-full bg-green-100 px-2 py-1 text-green-700">Ready</span>
                                ) : (
                                  <div className="space-y-1">
                                    {row.issues.map((issue) => (
                                      <span key={issue} className="block rounded-full bg-red-100 px-2 py-1 text-red-600">
                                        {issue}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeImportModal}
                    className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmHolidayImport}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                    disabled={holidayPreview.length === 0}
                  >
                    Queue Import
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-gray-600">
                  Provide the Google Calendar details to sync events as holidays. Only all-day events will be imported.
                </p>
                <label className="block text-sm font-medium text-gray-700">
                  Calendar ID
                  <input
                    value={googleSyncForm.calendarId}
                    onChange={(event) => setGoogleSyncForm((prev) => ({ ...prev, calendarId: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="calendar@group.calendar.google.com"
                  />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="text-sm font-medium text-gray-700">
                    From
                    <input
                      type="date"
                      value={googleSyncForm.from}
                      onChange={(event) => setGoogleSyncForm((prev) => ({ ...prev, from: event.target.value }))}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                  <label className="text-sm font-medium text-gray-700">
                    To
                    <input
                      type="date"
                      value={googleSyncForm.to}
                      onChange={(event) => setGoogleSyncForm((prev) => ({ ...prev, to: event.target.value }))}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeImportModal}
                    className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmGoogleSync}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                  >
                    Start Sync
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
