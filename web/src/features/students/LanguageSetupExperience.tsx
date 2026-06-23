import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { useAuthContext } from '../../auth/AuthProvider';
import {
  createGradeLanguageRule,
  createGradeLanguageRuleOption,
  createLanguageOption,
  deleteGradeLanguageRuleOption,
  getBranchStudents,
  getPrincipalSetup,
  updateGradeLanguageRule,
  type GradeLanguageRuleOptionRecord,
  type GradeLanguageRuleRecord,
  type LanguageOptionRecord,
  type StudentLanguageSelectionRecord,
} from '../../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../../hooks/useSetupRefresh';
import {
  StudentBadge,
  StudentButton,
  StudentCard,
  StudentCardHeader,
  StudentEmptyState,
  StudentField,
  StudentInput,
  StudentMetricCard,
  StudentPageHero,
} from './student-ui';
import {
  getBoardLanguagePolicy,
  resolveBoardKeyForAcademicYear,
  getDefaultOptionId,
  languageSlotLabels,
  languageSlots,
  type SupportedBoardKey,
  optionsForRuleSlot,
  type LanguageSlot,
} from './language-system';

type RuleDraft = {
  ruleId?: string;
  studentChoiceEnabled: boolean;
  firstLanguageRequired: boolean;
  secondLanguageRequired: boolean;
  thirdLanguageEnabled: boolean;
  thirdLanguageRequired: boolean;
  selectedOptions: Record<LanguageSlot, string[]>;
  defaultOptionId: Record<LanguageSlot, string>;
};

function createDefaultRuleDraft(
  grade: number,
  boardKey: SupportedBoardKey = 'cbse',
): RuleDraft {
  const policy = getBoardLanguagePolicy(boardKey, grade);
  return {
    studentChoiceEnabled: policy.studentChoiceEnabled,
    firstLanguageRequired: policy.firstLanguageRequired,
    secondLanguageRequired: policy.secondLanguageRequired,
    thirdLanguageEnabled: policy.thirdLanguageEnabled,
    thirdLanguageRequired: policy.thirdLanguageRequired,
    selectedOptions: {
      first: [],
      second: [],
      third: [],
    },
    defaultOptionId: {
      first: '',
      second: '',
      third: '',
    },
  };
}

function buildDraftForGrade(args: {
  grade: number;
  rules: GradeLanguageRuleRecord[];
  ruleOptions: GradeLanguageRuleOptionRecord[];
  boardKey: SupportedBoardKey;
}) {
  const policy = getBoardLanguagePolicy(args.boardKey, args.grade);
  const rule = args.rules.find((item) => item.grade === args.grade);
  if (!rule) {
    return {
      ...createDefaultRuleDraft(args.grade, args.boardKey),
      studentChoiceEnabled: policy.studentChoiceEnabled,
      firstLanguageRequired: policy.firstLanguageRequired,
      secondLanguageRequired: policy.secondLanguageRequired,
      thirdLanguageEnabled: policy.thirdLanguageEnabled,
      thirdLanguageRequired: policy.thirdLanguageRequired,
    };
  }

  const selectedOptions = {
    first: optionsForRuleSlot(rule.id, 'first', args.ruleOptions).map((option) => option.languageOptionId),
    second: optionsForRuleSlot(rule.id, 'second', args.ruleOptions).map((option) => option.languageOptionId),
    third: optionsForRuleSlot(rule.id, 'third', args.ruleOptions).map((option) => option.languageOptionId),
  };

  return {
    ruleId: rule.id,
    studentChoiceEnabled: policy.studentChoiceEnabled,
    firstLanguageRequired: policy.firstLanguageRequired,
    secondLanguageRequired: policy.secondLanguageRequired,
    thirdLanguageEnabled: policy.thirdLanguageEnabled,
    thirdLanguageRequired: policy.thirdLanguageRequired,
    selectedOptions,
    defaultOptionId: {
      first: getDefaultOptionId(optionsForRuleSlot(rule.id, 'first', args.ruleOptions)),
      second: getDefaultOptionId(optionsForRuleSlot(rule.id, 'second', args.ruleOptions)),
      third: getDefaultOptionId(optionsForRuleSlot(rule.id, 'third', args.ruleOptions)),
    },
  } satisfies RuleDraft;
}

export default function LanguageSetupExperience() {
  const { user } = useAuthContext();
  const [languageOptions, setLanguageOptions] = useState<LanguageOptionRecord[]>([]);
  const [gradeRules, setGradeRules] = useState<GradeLanguageRuleRecord[]>([]);
  const [gradeRuleOptions, setGradeRuleOptions] = useState<GradeLanguageRuleOptionRecord[]>([]);
  const [studentSelections, setStudentSelections] = useState<StudentLanguageSelectionRecord[]>([]);
  const [drafts, setDrafts] = useState<Record<number, RuleDraft>>({});
  const [activeBoardKey, setActiveBoardKey] = useState<SupportedBoardKey>('cbse');
  const [loading, setLoading] = useState(true);
  const [savingGrade, setSavingGrade] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [languageForm, setLanguageForm] = useState({ name: '', code: '' });
  const [addingLanguage, setAddingLanguage] = useState(false);

  const loadWorkspace = useCallback(async () => {
    if (!user?.branchId) return;
    setLoading(true);
    try {
      const [setup, studentData] = await Promise.all([
        getPrincipalSetup(user.branchId),
        getBranchStudents(user.branchId, undefined, 1200),
      ]);
      setLanguageOptions(setup.languageOptions);
      setGradeRules(setup.gradeLanguageRules);
      setGradeRuleOptions(setup.gradeLanguageRuleOptions);
      setStudentSelections(studentData.studentLanguageSelections);

      const activeAcademicYearId =
        setup.academicYears.find((year) => year.isActive)?.id ??
        setup.academicYears[0]?.id ??
        '';
      const resolvedBoardKey = resolveBoardKeyForAcademicYear(
        setup.schoolSyllabusConfigs,
        activeAcademicYearId,
      );
      setActiveBoardKey(resolvedBoardKey);

      const nextDrafts: Record<number, RuleDraft> = {};
      for (let grade = 1; grade <= 10; grade += 1) {
        nextDrafts[grade] = buildDraftForGrade({
          grade,
          rules: setup.gradeLanguageRules,
          ruleOptions: setup.gradeLanguageRuleOptions,
          boardKey: resolvedBoardKey,
        });
      }
      setDrafts(nextDrafts);
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to load language setup.');
    } finally {
      setLoading(false);
    }
  }, [user?.branchId]);

  useEffect(() => {
    void loadWorkspace();
  }, [loadWorkspace]);

  useSetupRefresh(() => {
    void loadWorkspace();
  });

  const metrics = useMemo(() => {
    const configuredGrades = gradeRules.length;
    return {
      languages: languageOptions.length,
      configuredGrades,
      flexibleGrades: Array.from({ length: 10 }, (_, index) => index + 1).filter((grade) =>
        getBoardLanguagePolicy(activeBoardKey, grade).studentChoiceEnabled,
      ).length,
      studentSelections: studentSelections.length,
    };
  }, [activeBoardKey, gradeRules.length, languageOptions.length, studentSelections.length]);

  function updateDraft(
    grade: number,
    updater: (current: RuleDraft) => RuleDraft,
  ) {
    setDrafts((current) => ({
      ...current,
      [grade]: updater(current[grade] ?? createDefaultRuleDraft(grade, activeBoardKey)),
    }));
  }

  function toggleSlotOption(
    grade: number,
    slot: LanguageSlot,
    languageOptionId: string,
  ) {
    updateDraft(grade, (current) => {
      const isSelected = current.selectedOptions[slot].includes(languageOptionId);
      const selected = isSelected
        ? current.selectedOptions[slot].filter((value) => value !== languageOptionId)
        : [...current.selectedOptions[slot], languageOptionId];
      const defaultOptionId =
        current.defaultOptionId[slot] && selected.includes(current.defaultOptionId[slot])
          ? current.defaultOptionId[slot]
          : selected[0] ?? '';
      return {
        ...current,
        selectedOptions: { ...current.selectedOptions, [slot]: selected },
        defaultOptionId: { ...current.defaultOptionId, [slot]: defaultOptionId },
      };
    });
  }

  async function handleAddLanguage() {
    if (!user?.organizationId || !user.branchId) return;
    const name = languageForm.name.trim();
    if (!name) {
      setMessage('Language name is required.');
      return;
    }
    setAddingLanguage(true);
    try {
      await createLanguageOption({
        organizationId: user.organizationId,
        branchId: user.branchId,
        name,
        code: languageForm.code.trim() || undefined,
        displayOrder: languageOptions.length,
      });
      setLanguageForm({ name: '', code: '' });
      notifySetupChanged();
      await loadWorkspace();
      setMessage(`${name} is now available for grade language rules.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Language could not be added.');
    } finally {
      setAddingLanguage(false);
    }
  }

  async function saveGradeRule(grade: number) {
    if (!user?.organizationId || !user.branchId) return;
    const draft = drafts[grade];
    if (!draft) return;
    const policy = getBoardLanguagePolicy(activeBoardKey, grade);
    const normalizedDraft: RuleDraft = {
      ...draft,
      studentChoiceEnabled: policy.studentChoiceEnabled,
      firstLanguageRequired: policy.firstLanguageRequired,
      secondLanguageRequired: policy.secondLanguageRequired,
      thirdLanguageEnabled: policy.thirdLanguageEnabled,
      thirdLanguageRequired: policy.thirdLanguageRequired,
      selectedOptions: {
        ...draft.selectedOptions,
        third: policy.thirdLanguageEnabled ? draft.selectedOptions.third : [],
      },
      defaultOptionId: {
        ...draft.defaultOptionId,
        third: policy.thirdLanguageEnabled ? draft.defaultOptionId.third : '',
      },
    };
    const languageNameById = new Map(
      languageOptions.map((option) => [option.id, option.name.trim().toLowerCase()]),
    );

    if (normalizedDraft.selectedOptions.first.length === 0) {
      setMessage(`Grade ${grade} needs at least one first language option.`);
      return;
    }
    if (
      policy.secondLanguageRequired &&
      normalizedDraft.selectedOptions.second.length === 0
    ) {
      setMessage(`Grade ${grade} needs at least one second language option.`);
      return;
    }

    const availableLanguageNames = new Set(
      languageSlots
        .filter((slot) => slot !== 'third' || policy.thirdLanguageEnabled)
        .flatMap((slot) => normalizedDraft.selectedOptions[slot])
        .map((languageOptionId) => languageNameById.get(languageOptionId) ?? '')
        .filter(Boolean),
    );

    for (const requiredLanguageName of policy.requiredLanguageNames) {
      if (availableLanguageNames.has(requiredLanguageName)) {
        continue;
      }

      const label =
        requiredLanguageName === 'kannada' ? 'Kannada' : 'English';
      setMessage(`${policy.boardLabel} requires ${label} to be available in the configured language options for Grade ${grade}.`);
      return;
    }

    if (!policy.studentChoiceEnabled) {
      const defaultLanguageNames = new Set(
        languageSlots
          .filter((slot) => slot !== 'third' || policy.thirdLanguageEnabled)
          .map((slot) => normalizedDraft.defaultOptionId[slot])
          .filter(Boolean)
          .map((languageOptionId) => languageNameById.get(languageOptionId) ?? '')
          .filter(Boolean),
      );

      for (const slot of languageSlots) {
        if (slot === 'third' && !policy.thirdLanguageEnabled) continue;
        const slotIsRequired =
          slot === 'first'
            ? policy.firstLanguageRequired
            : slot === 'second'
              ? policy.secondLanguageRequired
              : policy.thirdLanguageRequired;
        if (slotIsRequired && !normalizedDraft.defaultOptionId[slot]) {
          setMessage(`Set a default ${languageSlotLabels[slot].toLowerCase()} for Grade ${grade}.`);
          return;
        }
      }

      for (const requiredLanguageName of policy.requiredLanguageNames) {
        if (defaultLanguageNames.has(requiredLanguageName)) {
          continue;
        }
        const label =
          requiredLanguageName === 'kannada' ? 'Kannada' : 'English';
        setMessage(`Grade ${grade} is fixed by the school, so the default selection must include ${label}.`);
        return;
      }
    }

    setSavingGrade(grade);
    try {
      let ruleId = normalizedDraft.ruleId;
      if (ruleId) {
        await updateGradeLanguageRule({
          gradeLanguageRuleId: ruleId,
          studentChoiceEnabled: normalizedDraft.studentChoiceEnabled,
          firstLanguageRequired: normalizedDraft.firstLanguageRequired,
          secondLanguageRequired: normalizedDraft.secondLanguageRequired,
          thirdLanguageEnabled: normalizedDraft.thirdLanguageEnabled,
          thirdLanguageRequired: normalizedDraft.thirdLanguageRequired,
        });
      } else {
        const result = await createGradeLanguageRule({
          organizationId: user.organizationId,
          branchId: user.branchId,
          grade,
          studentChoiceEnabled: normalizedDraft.studentChoiceEnabled,
          firstLanguageRequired: normalizedDraft.firstLanguageRequired,
          secondLanguageRequired: normalizedDraft.secondLanguageRequired,
          thirdLanguageEnabled: normalizedDraft.thirdLanguageEnabled,
          thirdLanguageRequired: normalizedDraft.thirdLanguageRequired,
        });
        ruleId = result.gradeLanguageRule_insert.id;
      }

      const existingRuleOptions = gradeRuleOptions.filter((option) => option.gradeLanguageRuleId === ruleId);
      await Promise.all(existingRuleOptions.map((option) => deleteGradeLanguageRuleOption(option.id)));

      for (const slot of languageSlots) {
        const selected = normalizedDraft.selectedOptions[slot];
        if (slot === 'third' && !normalizedDraft.thirdLanguageEnabled) continue;
        for (const languageOptionId of selected) {
          await createGradeLanguageRuleOption({
            gradeLanguageRuleId: ruleId,
            languageOptionId,
            languageSlot: slot,
            isDefault: normalizedDraft.defaultOptionId[slot] === languageOptionId,
          });
        }
      }

      notifySetupChanged();
      await loadWorkspace();
      setMessage(`Grade ${grade} language rule saved.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : `Grade ${grade} could not be saved.`);
    } finally {
      setSavingGrade(null);
    }
  }

  if (loading) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Academics"
          title="Language setup"
          description="Loading language options, grade rules, and student selections."
        />
        <StudentCard className="h-[420px] animate-pulse bg-[var(--vn-surface-muted)]" />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <StudentPageHero
        eyebrow="Academics"
        title="Language setup built for real school boards"
        description="Configure the language catalogue once, decide which grades are fixed versus flexible, and let student-level choices flow into marks, timetable, and parent visibility."
      />

      {message ? (
        <div className="rounded-2xl border border-[rgba(37,99,235,0.12)] bg-[rgba(37,99,235,0.06)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
          {message}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StudentMetricCard label="Languages" value={String(metrics.languages)} hint="Active catalogue options" tone="accent" />
        <StudentMetricCard label="Configured grades" value={String(metrics.configuredGrades)} hint="Grades with saved language rules" />
        <StudentMetricCard label="Flexible grades" value={String(metrics.flexibleGrades)} hint="Student-choice enabled" tone="success" />
        <StudentMetricCard label="Selections saved" value={String(metrics.studentSelections)} hint="Student language picks already captured" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <StudentCard>
          <StudentCardHeader title="Language catalogue" description="Add the language options the branch can actually offer." />
          <div className="grid gap-4 px-5 py-5 lg:px-6">
            <StudentField label="Language name" required>
              <StudentInput
                value={languageForm.name}
                onChange={(event) => setLanguageForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Kannada"
              />
            </StudentField>
            <StudentField label="Short code">
              <StudentInput
                value={languageForm.code}
                onChange={(event) => setLanguageForm((current) => ({ ...current, code: event.target.value.toUpperCase() }))}
                placeholder="KAN"
              />
            </StudentField>
            <StudentButton onClick={handleAddLanguage} loading={addingLanguage}>
              <Plus className="h-4 w-4" />
              Add language
            </StudentButton>
            <div className="grid gap-3">
              {languageOptions.length === 0 ? (
                <StudentEmptyState
                  title="No languages added yet"
                  description="Start with the branch language catalogue so grade rules have real options to work with."
                />
              ) : (
                languageOptions.map((option) => (
                  <div key={option.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{option.name}</div>
                      <div className="text-xs text-[var(--vn-text-muted)]">{option.code || 'Code optional'}</div>
                    </div>
                    <StudentBadge tone="primary">Active</StudentBadge>
                  </div>
                ))
              )}
            </div>
          </div>
        </StudentCard>

        <div className="grid gap-4">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((grade) => {
            const draft = drafts[grade] ?? createDefaultRuleDraft(grade, activeBoardKey);
            const policy = getBoardLanguagePolicy(activeBoardKey, grade);
            const selectionCount = studentSelections.filter((selection) => {
              const studentGrade = selection.student.schoolClass?.grade ?? 0;
              return studentGrade === grade;
            }).length;

            return (
              <StudentCard key={grade}>
                <StudentCardHeader
                  title={`Grade ${grade}`}
                  description={`${policy.boardLabel}: ${grade < 5 ? 'school-fixed language defaults' : 'student-level language choice with board validation'}.`}
                  action={<StudentBadge tone={policy.studentChoiceEnabled ? 'success' : 'neutral'}>{policy.studentChoiceEnabled ? 'Student choice' : 'Fixed set'}</StudentBadge>}
                />
                <div className="grid gap-5 px-5 py-5 lg:px-6">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <label className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                      <input
                        className="mr-3"
                        type="checkbox"
                        checked={policy.studentChoiceEnabled}
                        disabled
                        readOnly
                      />
                      Student-level choice
                    </label>
                    <label className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                      <input
                        className="mr-3"
                        type="checkbox"
                        checked={policy.firstLanguageRequired}
                        disabled
                        readOnly
                      />
                      First language required
                    </label>
                    <label className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                      <input
                        className="mr-3"
                        type="checkbox"
                        checked={policy.secondLanguageRequired}
                        disabled
                        readOnly
                      />
                      Second language required
                    </label>
                    <label className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                      <input
                        className="mr-3"
                        type="checkbox"
                        checked={policy.thirdLanguageEnabled}
                        disabled
                        readOnly
                      />
                      Third language enabled
                    </label>
                  </div>

                  {policy.thirdLanguageEnabled ? (
                    <label className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                      <input
                        className="mr-3"
                        type="checkbox"
                        checked={policy.thirdLanguageRequired}
                        disabled
                        readOnly
                      />
                      Third language required
                    </label>
                  ) : null}

                  <div className="grid gap-4 xl:grid-cols-3">
                    {languageSlots.map((slot) => {
                      if (slot === 'third' && !policy.thirdLanguageEnabled) {
                        return null;
                      }

                      return (
                        <div key={slot} className="rounded-3xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{languageSlotLabels[slot]}</div>
                            <StudentBadge>{draft.selectedOptions[slot].length} options</StudentBadge>
                          </div>
                          <div className="mt-4 grid gap-3">
                            {languageOptions.map((option) => {
                              const selected = draft.selectedOptions[slot].includes(option.id);
                              return (
                                <label key={option.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-3 py-3 text-sm text-[var(--vn-text-default)]">
                                  <div className="flex items-center justify-between gap-3">
                                    <div>
                                      <input
                                        className="mr-3"
                                        type="checkbox"
                                        checked={selected}
                                        onChange={() => toggleSlotOption(grade, slot, option.id)}
                                      />
                                      {option.name}
                                    </div>
                                    {selected ? (
                                      <button
                                        type="button"
                                        className={`rounded-full px-2 py-1 text-xs font-semibold ${draft.defaultOptionId[slot] === option.id ? 'bg-[rgba(22,163,74,0.12)] text-[var(--vn-color-success-600)]' : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-muted)]'}`}
                                        onClick={() =>
                                          updateDraft(grade, (current) => ({
                                            ...current,
                                            defaultOptionId: { ...current.defaultOptionId, [slot]: option.id },
                                          }))
                                        }
                                        disabled={policy.studentChoiceEnabled}
                                      >
                                        {draft.defaultOptionId[slot] === option.id ? 'Default' : 'Set default'}
                                      </button>
                                    ) : null}
                                  </div>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl border border-[rgba(37,99,235,0.12)] bg-[rgba(37,99,235,0.06)] px-4 py-3 text-sm text-[var(--vn-text-default)]">
                    English is mandatory for every board.
                    {activeBoardKey === 'karnataka-state' ? ' Kannada must also appear in one of the configured slots for Karnataka grades.' : ''}
                    {!policy.studentChoiceEnabled ? ' Grades 1-4 stay fixed to the school defaults, so set the default badge for each active slot.' : ' Grades 5+ allow students to choose from the configured options below.'}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--vn-surface-muted)] px-4 py-3">
                    <div className="text-sm text-[var(--vn-text-muted)]">
                      {selectionCount > 0
                        ? `${selectionCount} student language selections already exist for this grade.`
                        : 'No student language selections have been saved for this grade yet.'}
                    </div>
                    <StudentButton onClick={() => saveGradeRule(grade)} loading={savingGrade === grade}>
                      <CheckCircle2 className="h-4 w-4" />
                      Save Grade {grade}
                    </StudentButton>
                  </div>
                </div>
              </StudentCard>
            );
          })}
        </div>
      </div>

      <StudentCard className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-[var(--vn-color-primary-700)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[var(--vn-text-strong)]">How this flows into the product</div>
            <div className="mt-2 text-sm leading-6 text-[var(--vn-text-muted)]">
              Language rules are used in student onboarding, student edit flows, class subject mapping, teacher marks entry, and parent-facing profile views. The goal is to keep language combinations flexible without hardcoding one board’s pattern across every school.
            </div>
          </div>
        </div>
      </StudentCard>
    </div>
  );
}
