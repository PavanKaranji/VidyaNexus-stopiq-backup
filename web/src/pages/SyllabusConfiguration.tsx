import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast, { type ToastType } from '../components/Toast';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getPrincipalSetup,
  saveSubjectConfiguration,
  type AcademicYearRecord,
  type ClassRecord,
  type ClassSubjectRecord,
  type GradeLanguageRuleOptionRecord,
  type GradeLanguageRuleRecord,
  type LanguageOptionRecord,
  type SchoolSyllabusConfigRecord,
} from '../services/dataconnect';
import { useSetupRefresh } from '../hooks/useSetupRefresh';
import {
  applyBoardPolicyToRule,
  optionsForRuleSlot,
  resolveBoardKey,
} from '../features/students/language-system';

const cardStyle: CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  borderRadius: 18,
  padding: 20,
  border: '1px solid rgba(99, 102, 241, 0.16)',
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function dedupeSubjectNames(values: string[]) {
  const seen = new Set<string>();
  return values
    .map((value) => value.trim().replace(/\s+/g, ' '))
    .filter((value) => {
      const key = normalize(value);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

type LocalSyllabusBoard = {
  id: string;
  templateKey: string;
  name: string;
  description: string;
};

type LocalSyllabusSubject = {
  id: string;
  syllabusId: string;
  grade: number;
  subjectName: string;
};

const LOCAL_SYLLABUS_BOARDS: LocalSyllabusBoard[] = [
  { id: '10000000-0000-0000-0000-000000000001', templateKey: 'cbse', name: 'CBSE', description: 'Common Indian national-board template with English, Hindi, Mathematics, Science, Social Science, Computer Science, and GK.' },
  { id: '10000000-0000-0000-0000-000000000002', templateKey: 'icse', name: 'ICSE', description: 'ICSE-style template with strong English, Mathematics, Sciences, History & Civics, Geography, and Computer Applications.' },
  { id: '10000000-0000-0000-0000-000000000003', templateKey: 'igcse', name: 'IGCSE', description: 'International curriculum template with English, Mathematics, Physics, Chemistry, Biology, and ICT.' },
  { id: '10000000-0000-0000-0000-000000000004', templateKey: 'karnataka-state', name: 'Karnataka State Board', description: 'State-board template with Kannada, English, Mathematics, Science, and Social Science.' },
];

const LEGACY_BOARD_IDS: Record<string, string> = {
  cbse: '10000000-0000-0000-0000-000000000001',
  icse: '10000000-0000-0000-0000-000000000002',
  igcse: '10000000-0000-0000-0000-000000000003',
  'karnataka-state': '10000000-0000-0000-0000-000000000004',
};

const LOCAL_SYLLABUS_SUBJECTS: LocalSyllabusSubject[] = LOCAL_SYLLABUS_BOARDS.flatMap((board) =>
  Array.from({ length: 10 }, (_, gradeIndex) => {
    const grade = gradeIndex + 1;
    const commonByBoard: Record<string, string[]> = {
      cbse: grade <= 5
        ? ['Mathematics', 'Environmental Science', 'Computer Science', 'General Knowledge']
        : ['Mathematics', 'Science', 'Social Science', 'Computer Science'],
      icse: grade <= 7
        ? ['Mathematics', 'Science', 'Social Studies', 'Computer Studies']
        : ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History & Civics', 'Geography', 'Computer Applications'],
      igcse: grade <= 7
        ? ['Mathematics', 'Science', 'Global Perspectives', 'ICT']
        : ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'ICT', 'Global Perspectives'],
      'karnataka-state': ['Mathematics', 'Science', 'Social Science'],
    };

    return (commonByBoard[board.templateKey] ?? []).map((subjectName) => ({
      id: `${board.id}-${grade}-${normalize(subjectName).replace(/\s+/g, '-')}`,
      syllabusId: board.id,
      grade,
      subjectName,
    }));
  }).flat()
);

const NON_ACADEMIC_SUBJECTS = [
  'Computer Science',
  'ICT / Digital Literacy',
  'Music',
  'Physical Training / Games',
  'Art & Craft',
  'Dance',
  'Yoga',
  'Library',
  'Moral Science',
  'Life Skills',
  'Value Education',
  'Environmental Education',
  'Drama / Theatre',
  'Karate',
  'Keyboard',
  'Robotics',
  'Creative Writing',
  'Reading Club',
  'Science Club',
  'Health Education',
];

function resolveBoardId(boardId?: string | null) {
  const resolved = boardId ? LEGACY_BOARD_IDS[boardId] ?? boardId : LOCAL_SYLLABUS_BOARDS[0].id;
  return LOCAL_SYLLABUS_BOARDS.some((board) => board.id === resolved) ? resolved : LOCAL_SYLLABUS_BOARDS[0].id;
}

function buildPersistedSubjectsByClass(classes: ClassRecord[], classSubjects: ClassSubjectRecord[]) {
  const grouped = classSubjects.reduce<Record<string, string[]>>((acc, subject) => {
    (acc[subject.classId] = acc[subject.classId] || []).push(subject.subjectName);
    return acc;
  }, {});

  return classes.reduce<Record<string, string[]>>((acc, schoolClass) => {
    acc[schoolClass.id] = dedupeSubjectNames(grouped[schoolClass.id] ?? []);
    return acc;
  }, {});
}

function buildGeneratedSubjectsByClass(
  classes: ClassRecord[],
  boardId: string,
  selectedNonAcademicSubjects: string[],
  customSubjects: string[],
  languageOptions: LanguageOptionRecord[],
  gradeLanguageRules: GradeLanguageRuleRecord[],
  gradeLanguageRuleOptions: GradeLanguageRuleOptionRecord[],
) {
  const boardKey = resolveBoardKey(boardId);
  const templateByGrade = LOCAL_SYLLABUS_SUBJECTS
    .filter((subject) => subject.syllabusId === boardId)
    .reduce<Record<number, string[]>>((acc, subject) => {
      (acc[subject.grade] = acc[subject.grade] || []).push(subject.subjectName);
      return acc;
    }, {});

  return classes.reduce<Record<string, string[]>>((acc, schoolClass) => {
    acc[schoolClass.id] = dedupeSubjectNames([
      ...buildLanguageSubjectsForGrade({
        grade: schoolClass.grade,
        boardKey,
        languageOptions,
        gradeLanguageRules,
        gradeLanguageRuleOptions,
      }),
      ...(templateByGrade[schoolClass.grade] ?? []),
      ...selectedNonAcademicSubjects,
      ...customSubjects,
    ]);
    return acc;
  }, {});
}

function deriveSharedExtraSubjects(
  classes: ClassRecord[],
  subjectsByClass: Record<string, string[]>,
  boardId: string,
  languageOptions: LanguageOptionRecord[],
  gradeLanguageRules: GradeLanguageRuleRecord[],
  gradeLanguageRuleOptions: GradeLanguageRuleOptionRecord[],
) {
  if (classes.length === 0) {
    return {
      nonAcademicSubjects: [],
      customSubjects: [],
    };
  }

  const knownActivitySubjects = new Map(
    NON_ACADEMIC_SUBJECTS.map((subjectName) => [normalize(subjectName), subjectName])
  );
  const boardKey = resolveBoardKey(boardId);
  const templateByGrade = LOCAL_SYLLABUS_SUBJECTS
    .filter((subject) => subject.syllabusId === boardId)
    .reduce<Record<number, Set<string>>>((acc, subject) => {
      const bucket = acc[subject.grade] ?? new Set<string>();
      bucket.add(normalize(subject.subjectName));
      acc[subject.grade] = bucket;
      return acc;
    }, {});
  const languageTemplateByGrade = classes.reduce<Record<number, Set<string>>>((acc, schoolClass) => {
    const bucket = acc[schoolClass.grade] ?? new Set<string>();
    for (const subjectName of buildLanguageSubjectsForGrade({
      grade: schoolClass.grade,
      boardKey,
      languageOptions,
      gradeLanguageRules,
      gradeLanguageRuleOptions,
    })) {
      bucket.add(normalize(subjectName));
    }
    acc[schoolClass.grade] = bucket;
    return acc;
  }, {});

  let sharedActivitySubjects: Set<string> | null = null;
  let sharedCustomSubjects: Set<string> | null = null;
  const customSubjectLabels = new Map<string, string>();
  for (const schoolClass of classes) {
    const persistedSubjects = dedupeSubjectNames(subjectsByClass[schoolClass.id] ?? []);
    if (!persistedSubjects.length) {
      return {
        nonAcademicSubjects: [],
        customSubjects: [],
      };
    }

    const templateSubjects = new Set<string>([
      ...(templateByGrade[schoolClass.grade] ?? new Set<string>()),
      ...(languageTemplateByGrade[schoolClass.grade] ?? new Set<string>()),
    ]);
    const activityExtras = new Set<string>();
    const customExtras = new Set<string>();

    for (const subjectName of persistedSubjects) {
      const subjectKey = normalize(subjectName);
      if (!subjectKey || templateSubjects.has(subjectKey)) {
        continue;
      }

      if (knownActivitySubjects.has(subjectKey)) {
        activityExtras.add(subjectKey);
        continue;
      }

      customExtras.add(subjectKey);
      if (!customSubjectLabels.has(subjectKey)) {
        customSubjectLabels.set(subjectKey, subjectName);
      }
    }

    if (sharedActivitySubjects === null) {
      sharedActivitySubjects = activityExtras;
    } else {
      const intersectedActivitySubjects = new Set<string>();
      for (const subjectKey of sharedActivitySubjects) {
        if (activityExtras.has(subjectKey)) {
          intersectedActivitySubjects.add(subjectKey);
        }
      }
      sharedActivitySubjects = intersectedActivitySubjects;
    }

    if (sharedCustomSubjects === null) {
      sharedCustomSubjects = customExtras;
    } else {
      const intersectedCustomSubjects = new Set<string>();
      for (const subjectKey of sharedCustomSubjects) {
        if (customExtras.has(subjectKey)) {
          intersectedCustomSubjects.add(subjectKey);
        }
      }
      sharedCustomSubjects = intersectedCustomSubjects;
    }
  }

  const customSubjects = Array.from(sharedCustomSubjects ?? [])
    .map((subjectKey) => customSubjectLabels.get(subjectKey) ?? subjectKey)
    .sort((left, right) => left.localeCompare(right));

  return {
    nonAcademicSubjects: NON_ACADEMIC_SUBJECTS.filter((subjectName) => sharedActivitySubjects?.has(normalize(subjectName))),
    customSubjects,
  };
}

function buildLanguageSubjectsForGrade(args: {
  grade: number;
  boardKey: ReturnType<typeof resolveBoardKey>;
  languageOptions: LanguageOptionRecord[];
  gradeLanguageRules: GradeLanguageRuleRecord[];
  gradeLanguageRuleOptions: GradeLanguageRuleOptionRecord[];
}) {
  const effectiveRule = applyBoardPolicyToRule(
    args.gradeLanguageRules.find((rule) => rule.grade === args.grade),
    args.boardKey,
    args.grade,
  );

  if (effectiveRule?.id) {
    const configuredSubjects = languageSlotsForBoard(effectiveRule)
      .flatMap((slot) => optionsForRuleSlot(effectiveRule.id, slot as 'first' | 'second' | 'third', args.gradeLanguageRuleOptions))
      .map((option) => option.languageOption.name)
      .filter(Boolean);

    if (configuredSubjects.length > 0) {
      return dedupeSubjectNames(configuredSubjects);
    }
  }

  return dedupeSubjectNames(args.languageOptions.map((option) => option.name));
}

function languageSlotsForBoard(rule: GradeLanguageRuleRecord) {
  return [
    'first',
    'second',
    ...(rule.thirdLanguageEnabled ? ['third'] : []),
  ] as const;
}

function buildSubjectConfigSignature(
  boardId: string | null,
  classes: ClassRecord[],
  subjectsByClass: Record<string, string[]>
) {
  return JSON.stringify({
    boardId: boardId ?? '',
    classes: classes.map((schoolClass) => ({
      classId: schoolClass.id,
      subjects: [...new Set((subjectsByClass[schoolClass.id] ?? []).map(normalize))].sort(),
    })),
  });
}

export default function SyllabusConfiguration() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [selectedAcademicYearId, setSelectedAcademicYearId] = useState('');
  const [allClasses, setAllClasses] = useState<ClassRecord[]>([]);
  const [allClassSubjects, setAllClassSubjects] = useState<ClassSubjectRecord[]>([]);
  const [schoolSyllabusConfigs, setSchoolSyllabusConfigs] = useState<SchoolSyllabusConfigRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [languageOptions, setLanguageOptions] = useState<LanguageOptionRecord[]>([]);
  const [gradeLanguageRules, setGradeLanguageRules] = useState<GradeLanguageRuleRecord[]>([]);
  const [gradeLanguageRuleOptions, setGradeLanguageRuleOptions] = useState<GradeLanguageRuleOptionRecord[]>([]);
  const [savedSubjectsByClass, setSavedSubjectsByClass] = useState<Record<string, string[]>>({});
  const [draftSubjectsByClass, setDraftSubjectsByClass] = useState<Record<string, string[]>>({});
  const [savedBoardId, setSavedBoardId] = useState<string | null>(null);
  const [selectedBoardId, setSelectedBoardId] = useState(LOCAL_SYLLABUS_BOARDS[0].id);
  const [selectedNonAcademicSubjects, setSelectedNonAcademicSubjects] = useState<string[]>([]);
  const [selectedCustomSubjects, setSelectedCustomSubjects] = useState<string[]>([]);
  const [customSubjectDraft, setCustomSubjectDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const userCanManage =
    user?.role === 'principal' ||
    user?.role === 'accountant' ||
    user?.role === 'platform_admin' ||
    user?.role === 'administrator';

  const activeYear = useMemo(
    () => academicYears.find((year) => year.isActive) ?? academicYears[0] ?? null,
    [academicYears]
  );

  const selectedAcademicYear = useMemo(
    () => academicYears.find((year) => year.id === selectedAcademicYearId) ?? activeYear,
    [academicYears, activeYear, selectedAcademicYearId]
  );

  const selectedBoard = useMemo(
    () => LOCAL_SYLLABUS_BOARDS.find((board) => board.id === selectedBoardId) ?? LOCAL_SYLLABUS_BOARDS[0],
    [selectedBoardId]
  );

  const loadData = useCallback(async () => {
    if (!user?.branchId || !userCanManage) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setStatusMessage('');

    try {
      const setupData = await getPrincipalSetup(user.branchId);
      setAcademicYears(setupData.academicYears);
      setAllClasses(setupData.classes);
      setAllClassSubjects(setupData.classSubjects);
      setSchoolSyllabusConfigs(setupData.schoolSyllabusConfigs);
      setLanguageOptions(setupData.languageOptions);
      setGradeLanguageRules(setupData.gradeLanguageRules);
      setGradeLanguageRuleOptions(setupData.gradeLanguageRuleOptions);
      setSelectedAcademicYearId((currentYearId) => {
        if (currentYearId && setupData.academicYears.some((year) => year.id === currentYearId)) {
          return currentYearId;
        }
        return setupData.academicYears.find((year) => year.isActive)?.id ?? setupData.academicYears[0]?.id ?? '';
      });
    } catch (error) {
      console.error(error);
      setStatusMessage('Could not load subject configuration.');
      setToast({ message: 'Could not load the latest saved subjects.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [user?.branchId, userCanManage]);

  useEffect(() => {
    void loadData().catch((error) => {
      console.error(error);
      setStatusMessage('Could not load subject configuration.');
      setLoading(false);
    });
  }, [loadData]);

  useSetupRefresh(() => {
    if (saving) return;
    void loadData();
  });

  useEffect(() => {
    if (!selectedAcademicYear) {
      setClasses([]);
      setSavedSubjectsByClass({});
      setDraftSubjectsByClass({});
      setSavedBoardId(null);
      setSelectedBoardId(LOCAL_SYLLABUS_BOARDS[0].id);
      setSelectedNonAcademicSubjects([]);
      setSelectedCustomSubjects([]);
      setCustomSubjectDraft('');
      setStatusMessage('Create an academic year before selecting syllabus.');
      return;
    }

    const selectedYearClasses = allClasses.filter((schoolClass) => schoolClass.academicYearId === selectedAcademicYear.id);
    const selectedClassIds = new Set(selectedYearClasses.map((schoolClass) => schoolClass.id));
    const persistedClassSubjects = allClassSubjects.filter((subject) => selectedClassIds.has(subject.classId));
    const persistedSubjectsByClass = buildPersistedSubjectsByClass(selectedYearClasses, persistedClassSubjects);
    const selectedConfig =
      schoolSyllabusConfigs.find((item) => item.academicYearId === selectedAcademicYear.id) ?? null;
    const resolvedBoardId = resolveBoardId(selectedConfig?.syllabusId);
    const inferredExtraSubjects = deriveSharedExtraSubjects(
      selectedYearClasses,
      persistedSubjectsByClass,
      resolvedBoardId,
      languageOptions,
      gradeLanguageRules,
      gradeLanguageRuleOptions,
    );
    const generatedSubjectsByClass = buildGeneratedSubjectsByClass(
      selectedYearClasses,
      resolvedBoardId,
      inferredExtraSubjects.nonAcademicSubjects,
      inferredExtraSubjects.customSubjects,
      languageOptions,
      gradeLanguageRules,
      gradeLanguageRuleOptions,
    );
    const initialDraftSubjectsByClass = selectedYearClasses.reduce<Record<string, string[]>>((acc, schoolClass) => {
      const persistedSubjects = persistedSubjectsByClass[schoolClass.id] ?? [];
      acc[schoolClass.id] = persistedSubjects.length > 0
        ? persistedSubjects
        : (generatedSubjectsByClass[schoolClass.id] ?? []);
      return acc;
    }, {});

    setClasses(selectedYearClasses);
    setSavedSubjectsByClass(persistedSubjectsByClass);
    setDraftSubjectsByClass(initialDraftSubjectsByClass);
    setSavedBoardId(selectedConfig?.syllabusId ?? null);
    setSelectedBoardId(resolvedBoardId);
    setSelectedNonAcademicSubjects(inferredExtraSubjects.nonAcademicSubjects);
    setSelectedCustomSubjects(inferredExtraSubjects.customSubjects);
    setCustomSubjectDraft('');
    setStatusMessage(
      selectedYearClasses.length === 0
        ? 'Create Classes & Sections before customizing class subjects.'
        : ''
    );
  }, [
    allClasses,
    allClassSubjects,
    gradeLanguageRuleOptions,
    gradeLanguageRules,
    languageOptions,
    schoolSyllabusConfigs,
    selectedAcademicYear,
  ]);

  const lockedMessage = !selectedAcademicYear
    ? 'Create an active academic year before selecting syllabus.'
    : classes.length === 0
      ? 'Create Classes & Sections before customizing class subjects.'
      : '';

  const savedSignature = useMemo(
    () => buildSubjectConfigSignature(savedBoardId, classes, savedSubjectsByClass),
    [classes, savedBoardId, savedSubjectsByClass]
  );

  const draftSignature = useMemo(
    () => buildSubjectConfigSignature(selectedBoardId, classes, draftSubjectsByClass),
    [classes, draftSubjectsByClass, selectedBoardId]
  );

  const isDirty = classes.length > 0 && savedSignature !== draftSignature;
  const hasSavedSubjects =
    classes.length > 0 &&
    classes.every((schoolClass) => (savedSubjectsByClass[schoolClass.id]?.length ?? 0) > 0);
  const canContinue = !isDirty && hasSavedSubjects && !lockedMessage;
  const configuredClassCount = classes.filter((schoolClass) => (savedSubjectsByClass[schoolClass.id]?.length ?? 0) > 0).length;
  const totalSubjectCount = Object.values(draftSubjectsByClass).reduce((total, subjects) => total + subjects.length, 0);

  const regenerateDraft = (
    boardId: string,
    nextNonAcademicSubjects: string[],
    nextCustomSubjects: string[],
  ) => {
    setDraftSubjectsByClass(
      buildGeneratedSubjectsByClass(
        classes,
        boardId,
        nextNonAcademicSubjects,
        nextCustomSubjects,
        languageOptions,
        gradeLanguageRules,
        gradeLanguageRuleOptions,
      ),
    );
  };

  const handleSelectBoard = (boardId: string) => {
    setSelectedBoardId(boardId);
    regenerateDraft(boardId, selectedNonAcademicSubjects, selectedCustomSubjects);
  };

  const toggleNonAcademicSubject = (subjectName: string) => {
    setSelectedNonAcademicSubjects((current) => {
      const exists = current.some((item) => normalize(item) === normalize(subjectName));
      const next = exists
        ? current.filter((item) => normalize(item) !== normalize(subjectName))
        : dedupeSubjectNames([...current, subjectName]);
      regenerateDraft(selectedBoardId, next, selectedCustomSubjects);
      return next;
    });
  };

  const addCustomSubject = () => {
    const subjectName = customSubjectDraft.trim().replace(/\s+/g, ' ');
    if (!subjectName) {
      setToast({ message: 'Enter a subject name before adding it.', type: 'warning' });
      return;
    }
    const customSubjectAlreadySelected = selectedCustomSubjects.some((item) => normalize(item) === normalize(subjectName));
    if (customSubjectAlreadySelected) {
      setToast({ message: `${subjectName} is already added as a custom subject.`, type: 'warning' });
      return;
    }

    const nextCustomSubjects = dedupeSubjectNames([...selectedCustomSubjects, subjectName]);
    setSelectedCustomSubjects(nextCustomSubjects);
    regenerateDraft(selectedBoardId, selectedNonAcademicSubjects, nextCustomSubjects);
    setCustomSubjectDraft('');
  };

  const removeCustomSubject = (subjectName: string) => {
    const nextCustomSubjects = selectedCustomSubjects.filter((item) => normalize(item) !== normalize(subjectName));
    setSelectedCustomSubjects(nextCustomSubjects);
    regenerateDraft(selectedBoardId, selectedNonAcademicSubjects, nextCustomSubjects);
  };

  const saveSyllabusConfiguration = async () => {
    if (!selectedBoardId || !selectedAcademicYear || !user?.branchId || !userCanManage) return;
    if (classes.length === 0) {
      setToast({ message: 'Create Classes & Sections before customizing class subjects.', type: 'warning' });
      return;
    }

    const sanitizedSubjectsByClass = classes.reduce<Record<string, string[]>>((acc, schoolClass) => {
      acc[schoolClass.id] = dedupeSubjectNames(draftSubjectsByClass[schoolClass.id] ?? []);
      return acc;
    }, {});

    const emptyClass = classes.find((schoolClass) => (sanitizedSubjectsByClass[schoolClass.id]?.length ?? 0) === 0);
    if (emptyClass) {
      setToast({
        message: `Grade ${emptyClass.grade}-${emptyClass.section} needs at least one subject before saving.`,
        type: 'warning',
      });
      return;
    }

    setSaving(true);
    setToast(null);
    try {
      const result = await saveSubjectConfiguration({
        academicYearId: selectedAcademicYear.id,
        syllabusId: selectedBoardId,
        classSubjectsByClass: sanitizedSubjectsByClass,
      });
      setSavedBoardId(selectedBoardId);
      setSavedSubjectsByClass(sanitizedSubjectsByClass);
      setDraftSubjectsByClass(sanitizedSubjectsByClass);
      setToast({
        message: `Subjects saved successfully for ${result.savedClassCount} classes. ${result.insertedSubjectCount} added, ${result.updatedSubjectCount} updated, ${result.removedSubjectCount} removed.`,
        type: 'success',
      });
    } catch (error) {
      console.error(error);
      const message = error instanceof Error
        ? error.message
        : 'Could not save subjects. Please try again.';
      setToast({ message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handlePrimaryAction = () => {
    if (canContinue) {
      navigate('/fees/config?tab=config');
      return;
    }
    void saveSyllabusConfiguration();
  };

  if (!userCanManage) {
    return (
      <div style={{ display: 'grid', gap: 20 }}>
        <div>
          <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Syllabus Configuration</h1>
          <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
            Subject configuration controls the class subject list used across timetable, marks, and teaching allocation.
          </p>
        </div>
        <div style={cardStyle}>
          <p style={{ color: '#fde68a', margin: 0 }}>
            Only Principal, Administrator, and Accountant roles can manage subject configuration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <LoadingOverlay visible={loading} message="Loading syllabus configuration…" hint="Fetching board templates and class subjects." />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div>
        <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Syllabus Configuration</h1>
        <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
          Save one reliable subject list per class so timetable, marks, and teacher allocation always read the same latest configuration.
        </p>
      </div>

      {statusMessage && (
        <div style={{ ...cardStyle, color: '#bfdbfe' }}>{statusMessage}</div>
      )}

      {lockedMessage && (
        <div style={{ ...cardStyle, color: '#fde68a', borderColor: 'rgba(245,158,11,0.35)', display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
          <span>{lockedMessage}</span>
          {classes.length === 0 && (
            <button type="button" onClick={() => navigate('/classes')} style={secondaryButton}>
              Go to Classes
            </button>
          )}
        </div>
      )}

      <section style={{ ...cardStyle, display: 'grid', gap: 12 }}>
        <div>
          <h2 style={{ color: '#f8fafc', margin: 0, fontSize: 18 }}>Academic Year</h2>
          <p style={{ color: '#94a3b8', margin: '6px 0 0', fontSize: 13 }}>
            Pick the academic year you want to manage. The subject draft and saved view update immediately.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <select
            value={selectedAcademicYear?.id ?? ''}
            onChange={(event) => setSelectedAcademicYearId(event.target.value)}
            disabled={loading || academicYears.length === 0}
            style={{
              minWidth: 220,
              padding: '10px 14px',
              borderRadius: 12,
              border: '1px solid rgba(148,163,184,0.22)',
              background: 'rgba(15,23,42,0.58)',
              color: '#f8fafc',
              fontWeight: 700,
            }}
          >
            {academicYears.map((year) => (
              <option key={year.id} value={year.id}>
                {year.name}{year.isActive ? ' (Current)' : ''}
              </option>
            ))}
          </select>
          {selectedAcademicYear && (
            <span style={helperTextBadge('#93c5fd')}>
              Working on {selectedAcademicYear.name}
            </span>
          )}
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
        {[
          { label: 'Academic year', value: selectedAcademicYear?.name ?? 'Not set', help: 'Year currently being configured' },
          { label: 'Classes saved', value: `${configuredClassCount}/${classes.length || 0}`, help: 'Classes with saved subjects in the database' },
          { label: 'Draft subjects', value: totalSubjectCount, help: 'Subjects that will be saved next' },
          { label: 'Selected board', value: selectedBoard.name, help: 'Template driving the current draft' },
        ].map((item) => (
          <div key={item.label} style={cardStyle}>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>{item.label}</p>
            <p style={{ margin: '8px 0 4px', color: '#f8fafc', fontSize: 24, fontWeight: 900 }}>{item.value}</p>
            <p style={{ margin: 0, color: '#64748b', fontSize: 12 }}>{item.help}</p>
          </div>
        ))}
      </section>

      <section style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ color: '#f8fafc', margin: 0, fontSize: 18 }}>Saved Subjects</h2>
            <p style={{ color: '#94a3b8', margin: '6px 0 0', fontSize: 13 }}>
              This reflects the latest subjects loaded from the database.
            </p>
          </div>
          <span style={statusBadge(isDirty ? 'warning' : 'success')}>
            {isDirty ? 'Unsaved changes' : 'All changes saved'}
          </span>
        </div>
        {classes.length === 0 ? (
          <p style={{ color: '#94a3b8', margin: 0 }}>Create classes first to see saved subjects.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {classes.map((schoolClass) => {
              const persistedSubjects = savedSubjectsByClass[schoolClass.id] ?? [];
              return (
                <div key={schoolClass.id} style={{ borderRadius: 14, border: '1px solid rgba(148,163,184,0.14)', padding: 12, background: 'rgba(15,23,42,0.34)' }}>
                  <p style={{ margin: '0 0 8px', color: '#e2e8f0', fontWeight: 800 }}>
                    Grade {schoolClass.grade}-{schoolClass.section}
                  </p>
                  <p style={{ margin: 0, color: persistedSubjects.length > 0 ? '#bfdbfe' : '#94a3b8', fontSize: 12 }}>
                    {persistedSubjects.length > 0 ? persistedSubjects.join(', ') : 'Not saved yet.'}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section style={{ ...cardStyle, display: 'grid', gap: 16 }}>
        <div>
          <h2 style={{ color: '#f8fafc', margin: 0, fontSize: 18 }}>1. Build Subject Draft</h2>
          <p style={{ color: '#94a3b8', margin: '6px 0 0', fontSize: 13 }}>
            Choose the board template and optional subjects, then save one clean subject set per class.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
          {LOCAL_SYLLABUS_BOARDS.map((board) => {
            const selected = board.id === selectedBoardId;
            return (
              <button
                key={board.id}
                type="button"
                disabled={Boolean(lockedMessage) || saving}
                onClick={() => handleSelectBoard(board.id)}
                style={{
                  textAlign: 'left',
                  borderRadius: 16,
                  padding: 16,
                  border: selected ? '1px solid #60a5fa' : '1px solid rgba(148,163,184,0.18)',
                  background: selected ? 'rgba(37,99,235,0.20)' : 'rgba(15,23,42,0.58)',
                  color: '#e2e8f0',
                  cursor: lockedMessage || saving ? 'not-allowed' : 'pointer',
                  minHeight: 128,
                  opacity: lockedMessage || saving ? 0.7 : 1,
                }}
              >
                <span style={{ display: 'block', color: selected ? '#bfdbfe' : '#f8fafc', fontWeight: 900, marginBottom: 8 }}>{board.name}</span>
                <span style={{ display: 'block', color: '#94a3b8', fontSize: 12, lineHeight: 1.5 }}>{board.description}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gap: 10, borderTop: '1px solid rgba(148,163,184,0.12)', paddingTop: 16 }}>
          <div>
            <h3 style={{ margin: 0, color: '#e2e8f0', fontSize: 15, fontWeight: 900 }}>Add Activity Subjects</h3>
            <p style={{ margin: '5px 0 0', color: '#94a3b8', fontSize: 12, lineHeight: 1.5 }}>
              These will be included in every class in the current draft and saved together.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {NON_ACADEMIC_SUBJECTS.map((subjectName) => {
              const selected = selectedNonAcademicSubjects.some((item) => normalize(item) === normalize(subjectName));
              return (
                <button
                  key={subjectName}
                  type="button"
                  disabled={Boolean(lockedMessage) || saving}
                  onClick={() => toggleNonAcademicSubject(subjectName)}
                  style={chipButton(selected, Boolean(lockedMessage) || saving)}
                >
                  {selected ? 'Added' : 'Add'} {subjectName}
                </button>
              );
            })}
          </div>
          {selectedNonAcademicSubjects.length > 0 && (
            <p style={{ margin: 0, color: '#bfdbfe', fontSize: 12 }}>
              Selected activity subjects: {selectedNonAcademicSubjects.join(', ')}
            </p>
          )}
        </div>

        <div style={{ display: 'grid', gap: 10, borderTop: '1px solid rgba(148,163,184,0.12)', paddingTop: 16 }}>
          <div>
            <h3 style={{ margin: 0, color: '#e2e8f0', fontSize: 15, fontWeight: 900 }}>Add Custom Subjects</h3>
            <p style={{ margin: '5px 0 0', color: '#94a3b8', fontSize: 12, lineHeight: 1.5 }}>
              Add school-specific subjects directly into the same subject list. They are treated exactly like any other subject.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <input
              type="text"
              value={customSubjectDraft}
              onChange={(event) => setCustomSubjectDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addCustomSubject();
                }
              }}
              disabled={Boolean(lockedMessage) || saving}
              placeholder="Example: Robotics Lab"
              style={{
                flex: '1 1 240px',
                minWidth: 220,
                padding: '10px 14px',
                borderRadius: 12,
                border: '1px solid rgba(148,163,184,0.22)',
                background: 'rgba(15,23,42,0.58)',
                color: '#f8fafc',
              }}
            />
            <button
              type="button"
              disabled={Boolean(lockedMessage) || saving}
              onClick={addCustomSubject}
              style={chipButton(false, Boolean(lockedMessage) || saving)}
            >
              Add custom subject
            </button>
          </div>
          {selectedCustomSubjects.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {selectedCustomSubjects.map((subjectName) => (
                <button
                  key={subjectName}
                  type="button"
                  disabled={Boolean(lockedMessage) || saving}
                  onClick={() => removeCustomSubject(subjectName)}
                  style={chipButton(true, Boolean(lockedMessage) || saving)}
                >
                  Remove {subjectName}
                </button>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
              No custom subjects added for this academic year yet.
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button
            type="button"
            disabled={saving || loading || Boolean(lockedMessage) || !selectedBoardId || (!isDirty && !canContinue)}
            onClick={handlePrimaryAction}
            style={{
              ...primaryButton,
              opacity: saving || loading || Boolean(lockedMessage) || !selectedBoardId || (!isDirty && !canContinue) ? 0.65 : 1,
              cursor: saving || loading || Boolean(lockedMessage) || !selectedBoardId || (!isDirty && !canContinue) ? 'not-allowed' : 'pointer',
            }}
          >
            {saving ? 'Saving subjects...' : isDirty ? 'Save Subject Configuration' : canContinue ? 'Continue to Fees' : 'Subjects Saved'}
          </button>
          <span style={helperTextBadge(isDirty ? '#facc15' : '#22c55e')}>
            {isDirty ? 'Changes not saved yet' : canContinue ? 'Database is in sync. You can continue.' : 'Database is in sync'}
          </span>
        </div>

        <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>
          {selectedBoard.description}
        </p>
      </section>

      <section style={cardStyle}>
        <h2 style={{ color: '#f8fafc', margin: '0 0 12px', fontSize: 18 }}>2. Preview Next Saved State</h2>
        <p style={{ color: '#94a3b8', margin: '0 0 14px', fontSize: 13 }}>
          This preview shows exactly what will be written to the database on the next save.
        </p>
        {loading ? (
          <p style={{ color: '#94a3b8', margin: 0 }}>Loading configured classes...</p>
        ) : classes.length === 0 ? (
          <p style={{ color: '#94a3b8', margin: 0 }}>Create classes first to preview subject configuration.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {classes.map((schoolClass) => (
              <div key={schoolClass.id} style={{ borderRadius: 14, border: '1px solid rgba(148,163,184,0.14)', padding: 12 }}>
                <p style={{ margin: '0 0 8px', color: '#e2e8f0', fontWeight: 800 }}>
                  Grade {schoolClass.grade}-{schoolClass.section}
                </p>
                <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
                  {(draftSubjectsByClass[schoolClass.id] ?? []).join(', ') || 'No subjects selected'}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const primaryButton: CSSProperties = {
  padding: '10px 16px',
  borderRadius: 12,
  border: 'none',
  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
  color: '#fff',
  fontWeight: 800,
};

const secondaryButton: CSSProperties = {
  padding: '10px 16px',
  borderRadius: 12,
  border: '1px solid rgba(148,163,184,0.25)',
  background: 'rgba(15,23,42,0.65)',
  color: '#cbd5e1',
  fontWeight: 800,
  cursor: 'pointer',
};

function chipButton(selected: boolean, disabled: boolean): CSSProperties {
  return {
    padding: '9px 12px',
    borderRadius: 999,
    border: selected ? '1px solid rgba(96,165,250,0.7)' : '1px solid rgba(148,163,184,0.22)',
    background: selected ? 'rgba(37,99,235,0.22)' : 'rgba(15,23,42,0.58)',
    color: selected ? '#dbeafe' : '#cbd5e1',
    fontWeight: 800,
    fontSize: 12,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
  };
}

function statusBadge(type: 'success' | 'warning'): CSSProperties {
  return {
    padding: '8px 12px',
    borderRadius: 999,
    border: type === 'success' ? '1px solid rgba(34,197,94,0.35)' : '1px solid rgba(250,204,21,0.35)',
    background: type === 'success' ? 'rgba(34,197,94,0.16)' : 'rgba(250,204,21,0.16)',
    color: type === 'success' ? '#bbf7d0' : '#fde68a',
    fontSize: 12,
    fontWeight: 800,
  };
}

function helperTextBadge(color: string): CSSProperties {
  return {
    padding: '8px 12px',
    borderRadius: 999,
    border: `1px solid ${color}33`,
    background: `${color}14`,
    color,
    fontSize: 12,
    fontWeight: 700,
  };
}
