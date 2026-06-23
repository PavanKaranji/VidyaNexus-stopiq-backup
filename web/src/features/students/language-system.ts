import type {
  ClassSubjectRecord,
  GradeLanguageRuleOptionRecord,
  GradeLanguageRuleRecord,
  LanguageOptionRecord,
  SchoolSyllabusConfigRecord,
  StudentLanguageSelectionRecord,
} from '../../services/dataconnect';

export type LanguageSlot = 'first' | 'second' | 'third';
export type SupportedBoardKey = 'cbse' | 'icse' | 'igcse' | 'karnataka-state';

export const languageSlots: LanguageSlot[] = ['first', 'second', 'third'];

export const languageSlotLabels: Record<LanguageSlot, string> = {
  first: 'First Language',
  second: 'Second Language',
  third: 'Third Language',
};

export type LanguageSelectionState = {
  firstLanguageId: string;
  secondLanguageId: string;
  thirdLanguageId: string;
};

const BOARD_ID_TO_KEY: Record<string, SupportedBoardKey> = {
  '10000000-0000-0000-0000-000000000001': 'cbse',
  '10000000-0000-0000-0000-000000000002': 'icse',
  '10000000-0000-0000-0000-000000000003': 'igcse',
  '10000000-0000-0000-0000-000000000004': 'karnataka-state',
};

const BOARD_LABELS: Record<SupportedBoardKey, string> = {
  cbse: 'CBSE',
  icse: 'ICSE',
  igcse: 'IGCSE',
  'karnataka-state': 'Karnataka State Board',
};

export type BoardLanguagePolicy = {
  boardKey: SupportedBoardKey;
  boardLabel: string;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
  requiredLanguageNames: string[];
};

export function languageFieldForSlot(slot: LanguageSlot) {
  switch (slot) {
    case 'first':
      return 'firstLanguageId';
    case 'second':
      return 'secondLanguageId';
    case 'third':
    default:
      return 'thirdLanguageId';
  }
}

export function normalizeName(value: string | null | undefined) {
  return (value ?? '').trim().toLowerCase();
}

export function resolveBoardKey(
  syllabusId?: string | null,
  syllabusName?: string | null,
): SupportedBoardKey {
  const directMatch = syllabusId ? BOARD_ID_TO_KEY[syllabusId] : null;
  if (directMatch) {
    return directMatch;
  }

  const normalizedName = normalizeName(syllabusName);
  if (normalizedName.includes('karnataka')) return 'karnataka-state';
  if (normalizedName.includes('igcse')) return 'igcse';
  if (normalizedName.includes('icse')) return 'icse';
  return 'cbse';
}

export function resolveBoardKeyForAcademicYear(
  configs: SchoolSyllabusConfigRecord[],
  academicYearId: string | null | undefined,
) {
  if (!configs.length) return 'cbse' satisfies SupportedBoardKey;
  const matchedConfig = configs.find((config) => config.academicYearId === academicYearId);
  const fallbackConfig = matchedConfig ?? configs[0];
  return resolveBoardKey(
    fallbackConfig?.syllabusId,
    fallbackConfig?.syllabus?.name,
  );
}

export function getBoardLanguagePolicy(
  boardKey: SupportedBoardKey | null | undefined,
  grade: number | string,
): BoardLanguagePolicy {
  const resolvedBoardKey = boardKey ?? 'cbse';
  const numericGrade = Number(grade);
  const studentChoiceEnabled = numericGrade >= 5;
  const thirdLanguageEnabled =
    resolvedBoardKey !== 'igcse' && numericGrade >= 5;

  return {
    boardKey: resolvedBoardKey,
    boardLabel: BOARD_LABELS[resolvedBoardKey],
    studentChoiceEnabled,
    firstLanguageRequired: true,
    secondLanguageRequired: resolvedBoardKey !== 'igcse',
    thirdLanguageEnabled,
    thirdLanguageRequired: false,
    requiredLanguageNames:
      resolvedBoardKey === 'karnataka-state'
        ? ['english', 'kannada']
        : ['english'],
  };
}

export function applyBoardPolicyToRule(
  rule: GradeLanguageRuleRecord | null | undefined,
  boardKey: SupportedBoardKey | null | undefined,
  grade?: number | string,
) {
  if (!rule && grade == null) return null;
  const numericGrade = Number(grade ?? rule?.grade ?? 0);
  if (!numericGrade) return null;
  const policy = getBoardLanguagePolicy(boardKey, numericGrade);

  return {
    ...(rule ?? {
      id: '',
      organizationId: '',
      branchId: '',
      grade: numericGrade,
      createdAt: '',
      updatedAt: '',
    }),
    grade: numericGrade,
    studentChoiceEnabled: policy.studentChoiceEnabled,
    firstLanguageRequired: policy.firstLanguageRequired,
    secondLanguageRequired: policy.secondLanguageRequired,
    thirdLanguageEnabled: policy.thirdLanguageEnabled,
    thirdLanguageRequired: policy.thirdLanguageRequired,
  } satisfies GradeLanguageRuleRecord;
}

export function buildLanguageOptionNameById(
  languageOptions: LanguageOptionRecord[],
) {
  return new Map(
    languageOptions.map((option) => [option.id, normalizeName(option.name)]),
  );
}

export function getSelectedLanguageNames(
  selections: LanguageSelectionState,
  languageOptions: LanguageOptionRecord[],
) {
  const optionNames = buildLanguageOptionNameById(languageOptions);
  return languageSlots
    .map((slot) => selections[languageFieldForSlot(slot)])
    .filter(Boolean)
    .map((languageOptionId) => optionNames.get(languageOptionId) ?? '')
    .filter(Boolean);
}

export function getRuleForGrade(
  rules: GradeLanguageRuleRecord[],
  grade: number | string,
) {
  const numericGrade = Number(grade);
  if (!numericGrade) return null;
  return rules.find((rule) => rule.grade === numericGrade) ?? null;
}

export function optionsForRuleSlot(
  ruleId: string | null | undefined,
  slot: LanguageSlot,
  ruleOptions: GradeLanguageRuleOptionRecord[],
) {
  if (!ruleId) return [];
  return ruleOptions.filter(
    (option) =>
      option.gradeLanguageRuleId === ruleId &&
      option.languageSlot.toLowerCase() === slot,
  );
}

export function isSlotEnabled(
  rule: GradeLanguageRuleRecord | null | undefined,
  slot: LanguageSlot,
) {
  if (!rule) return false;
  if (slot === 'third') return rule.thirdLanguageEnabled;
  return true;
}

export function isSlotRequired(
  rule: GradeLanguageRuleRecord | null | undefined,
  slot: LanguageSlot,
) {
  if (!rule) return false;
  if (slot === 'first') return rule.firstLanguageRequired;
  if (slot === 'second') return rule.secondLanguageRequired;
  return rule.thirdLanguageEnabled && rule.thirdLanguageRequired;
}

export function getDefaultOptionId(
  slotOptions: GradeLanguageRuleOptionRecord[],
) {
  return (
    slotOptions.find((option) => option.isDefault)?.languageOptionId ??
    slotOptions[0]?.languageOptionId ??
    ''
  );
}

export function getLanguageOptionLabel(
  languageOptionId: string,
  languageOptions: LanguageOptionRecord[],
) {
  return (
    languageOptions.find((option) => option.id === languageOptionId)?.name ?? ''
  );
}

export function getClassSubjectForLanguage(
  classId: string,
  languageOptionId: string,
  languageOptions: LanguageOptionRecord[],
  classSubjects: ClassSubjectRecord[],
) {
  const subjectName = normalizeName(
    getLanguageOptionLabel(languageOptionId, languageOptions),
  );
  if (!subjectName) return null;
  return (
    classSubjects.find(
      (subject) =>
        subject.classId === classId &&
        normalizeName(subject.subjectName) === subjectName,
    ) ?? null
  );
}

export function buildDesiredStudentLanguageSelections(args: {
  classId: string;
  languageOptions: LanguageOptionRecord[];
  classSubjects: ClassSubjectRecord[];
  selections: LanguageSelectionState;
  rule: GradeLanguageRuleRecord | null;
}) {
  const desired = [] as Array<{
    slot: LanguageSlot;
    languageOptionId: string;
    classSubjectId: string | null;
  }>;

  for (const slot of languageSlots) {
    if (!isSlotEnabled(args.rule, slot)) continue;
    const value = args.selections[languageFieldForSlot(slot)];
    if (!value) continue;
    const classSubject = getClassSubjectForLanguage(
      args.classId,
      value,
      args.languageOptions,
      args.classSubjects,
    );
    desired.push({
      slot,
      languageOptionId: value,
      classSubjectId: classSubject?.id ?? null,
    });
  }

  return desired;
}

export async function syncStudentLanguageSelections(args: {
  studentId: string;
  existingSelections: StudentLanguageSelectionRecord[];
  desiredSelections: Array<{
    slot: LanguageSlot;
    languageOptionId: string;
    classSubjectId: string | null;
  }>;
  createSelection: (input: {
    studentId: string;
    languageOptionId: string;
    languageSlot: string;
    classSubjectId?: string | null;
  }) => Promise<unknown>;
  updateSelection: (input: {
    studentLanguageSelectionId: string;
    languageOptionId: string;
    classSubjectId?: string | null;
  }) => Promise<unknown>;
  deleteSelection: (studentLanguageSelectionId: string) => Promise<unknown>;
}) {
  const existingBySlot = new Map(
    args.existingSelections
      .filter((selection) => selection.studentId === args.studentId)
      .map((selection) => [
        selection.languageSlot.toLowerCase(),
        selection,
      ]),
  );
  const desiredSlots = new Set(args.desiredSelections.map((selection) => selection.slot));

  for (const selection of args.desiredSelections) {
    const existing = existingBySlot.get(selection.slot);
    if (!existing) {
      await args.createSelection({
        studentId: args.studentId,
        languageOptionId: selection.languageOptionId,
        languageSlot: selection.slot,
        classSubjectId: selection.classSubjectId,
      });
      continue;
    }

    if (
      existing.languageOptionId !== selection.languageOptionId ||
      (existing.classSubjectId ?? null) !== selection.classSubjectId
    ) {
      await args.updateSelection({
        studentLanguageSelectionId: existing.id,
        languageOptionId: selection.languageOptionId,
        classSubjectId: selection.classSubjectId,
      });
    }
  }

  for (const existing of existingBySlot.values()) {
    const slot = existing.languageSlot.toLowerCase() as LanguageSlot;
    if (desiredSlots.has(slot)) continue;
    await args.deleteSelection(existing.id);
  }
}
