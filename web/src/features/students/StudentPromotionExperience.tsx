import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../auth/AuthProvider';
import {
  getPrincipalSetup,
  getStudentExitRecords,
  getStudentPromotionWorkspace,
  passoutStudent,
  promoteStudent,
  type AcademicYearRecord,
  type ClassRecord,
  type PromotionStudentRecord,
} from '../../services/schoolApi';
import { notifySetupChanged } from '../../hooks/useSetupRefresh';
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
  StudentSelect,
  StudentStepRail,
  StudentTextarea,
} from './student-ui';
import {
  formatDate,
  getInitials,
} from './student-utils';

type HistoryRecord = Awaited<ReturnType<typeof getStudentExitRecords>>['studentAcademicRecords'][number];

const progressionSteps = [
  {
    id: 'context',
    label: 'Current class',
    description: 'Choose the source academic year and class you are progressing from.',
  },
  {
    id: 'students',
    label: 'Students',
    description: 'Select the students that should move together in this run.',
  },
  {
    id: 'target',
    label: 'Target year',
    description: 'Confirm the next academic year before you map sections.',
  },
  {
    id: 'mapping',
    label: 'Mapping',
    description: 'Review the class and section destination for each selected student.',
  },
  {
    id: 'preview',
    label: 'Preview',
    description: 'Do one final check and confirm the progression in a clean summary.',
  },
];

function classLabel(schoolClass?: { grade: number; section: string } | null) {
  if (!schoolClass) return 'Class not assigned';
  return `Grade ${schoolClass.grade} · Section ${schoolClass.section}`;
}

function suggestNextAcademicYearId(
  academicYears: AcademicYearRecord[],
  currentAcademicYearId: string,
) {
  const ordered = [...academicYears].sort(
    (left, right) => new Date(left.startDate ?? 0).getTime() - new Date(right.startDate ?? 0).getTime(),
  );
  const currentIndex = ordered.findIndex((item) => item.id === currentAcademicYearId);
  return ordered[currentIndex + 1]?.id ?? '';
}

function buildSuggestedTargets(
  students: PromotionStudentRecord[],
  targetClasses: ClassRecord[],
) {
  return students.reduce<Record<string, string>>((accumulator, student) => {
    const suggested = targetClasses.find(
      (schoolClass) =>
        schoolClass.grade === (student.class?.grade ?? 0) + 1 &&
        schoolClass.section === student.class?.section,
    );
    if (suggested) accumulator[student.id] = suggested.id;
    return accumulator;
  }, {});
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function StudentPromotionExperience() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthContext();
  const preselectedState = (location.state as { preselectedStudentId?: string; sourceClassId?: string } | null) ?? {};

  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [students, setStudents] = useState<PromotionStudentRecord[]>([]);
  const [sourceAcademicYearId, setSourceAcademicYearId] = useState('');
  const [sourceClassId, setSourceClassId] = useState('');
  const [targetAcademicYearId, setTargetAcademicYearId] = useState('');
  const [targetClassByStudent, setTargetClassByStudent] = useState<Record<string, string>>({});
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [actionDate, setActionDate] = useState(today());
  const [notes, setNotes] = useState('');
  const [historyStatus, setHistoryStatus] = useState<'transferred' | 'passout'>('passout');
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [prefillApplied, setPrefillApplied] = useState(false);

  const canManageStudentProgression = ['principal', 'administrator', 'accountant'].includes(user?.role ?? '');

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId) return;
    let isMounted = true;

    (async () => {
      setLoading(true);
      setError('');
      try {
        const setup = await getPrincipalSetup(branchId);
        if (!isMounted) return;
        const orderedYears = [...setup.academicYears].sort(
          (left, right) => new Date(left.startDate ?? 0).getTime() - new Date(right.startDate ?? 0).getTime(),
        );
        const activeYear = orderedYears.find((year) => year.isActive) ?? orderedYears[orderedYears.length - 1];
        setAcademicYears(orderedYears);
        setClasses(setup.classes);
        setSourceAcademicYearId(activeYear?.id ?? '');
      } catch (fetchError) {
        if (!isMounted) return;
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to load progression workspace.');
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [user?.branchId]);

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId || !sourceAcademicYearId) return;
    let isMounted = true;

    (async () => {
      setLoading(true);
      setError('');
      setSuccess('');
      try {
        const workspace = await getStudentPromotionWorkspace(branchId, sourceAcademicYearId);
        if (!isMounted) return;
        setAcademicYears((current) => (current.length ? current : workspace.academicYears));
        setClasses(workspace.classes);
        setStudents(workspace.students);

        const sourceClasses = workspace.classes.filter((schoolClass) => schoolClass.academicYearId === sourceAcademicYearId);
        const defaultSourceClassId = preselectedState.sourceClassId && sourceClasses.some((schoolClass) => schoolClass.id === preselectedState.sourceClassId)
          ? preselectedState.sourceClassId
          : sourceClasses[0]?.id ?? '';
        setSourceClassId((current) => {
          if (current && sourceClasses.some((schoolClass) => schoolClass.id === current)) return current;
          return defaultSourceClassId;
        });

        const nextYearId = suggestNextAcademicYearId(workspace.academicYears, sourceAcademicYearId);
        setTargetAcademicYearId((current) => current || nextYearId);
      } catch (fetchError) {
        if (!isMounted) return;
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to load student promotion data.');
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [preselectedState.sourceClassId, sourceAcademicYearId, user?.branchId]);

  useEffect(() => {
    const targetClasses = classes.filter((schoolClass) => schoolClass.academicYearId === targetAcademicYearId);
    setTargetClassByStudent(buildSuggestedTargets(students, targetClasses));
  }, [classes, students, targetAcademicYearId]);

  useEffect(() => {
    if (!preselectedState.preselectedStudentId || prefillApplied || students.length === 0) return;
    const selected = students.find((student) => student.id === preselectedState.preselectedStudentId);
    if (!selected) {
      setPrefillApplied(true);
      return;
    }
    setSelectedStudentIds([selected.id]);
    setSourceClassId(selected.classId);
    setPrefillApplied(true);
    setCurrentStep(1);
  }, [prefillApplied, preselectedState.preselectedStudentId, students]);

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId || !sourceAcademicYearId) return;
    let isMounted = true;

    (async () => {
      setHistoryLoading(true);
      try {
        const response = await getStudentExitRecords(branchId, sourceAcademicYearId, historyStatus);
        if (!isMounted) return;
        setHistoryRecords(response.studentAcademicRecords);
      } catch {
        if (!isMounted) return;
        setHistoryRecords([]);
      } finally {
        if (isMounted) setHistoryLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [historyStatus, sourceAcademicYearId, user?.branchId]);

  const sourceClasses = classes.filter((schoolClass) => schoolClass.academicYearId === sourceAcademicYearId);
  const targetClasses = classes.filter((schoolClass) => schoolClass.academicYearId === targetAcademicYearId);
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesClass = sourceClassId ? student.classId === sourceClassId : true;
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        (student.parent?.name ?? '').toLowerCase().includes(query);
      return matchesClass && matchesSearch;
    });
  }, [search, sourceClassId, students]);

  const selectedStudents = students.filter((student) => selectedStudentIds.includes(student.id));
  const promotableStudents = selectedStudents.filter((student) => (student.class?.grade ?? 0) < 10);
  const passoutStudents = selectedStudents.filter((student) => (student.class?.grade ?? 0) >= 10);
  const promotionBlockedStudents = students.filter((student) => (student.outstandingAcademicBalance ?? 0) > 0 && (student.class?.grade ?? 0) < 10);

  function toggleStudent(studentId: string) {
    const student = students.find((candidate) => candidate.id === studentId);
    if (student && (student.outstandingAcademicBalance ?? 0) > 0 && (student.class?.grade ?? 0) < 10) {
      setError(student.promotionBlockedReason || 'Outstanding Academic fees must be cleared before promotion.');
      return;
    }
    setSelectedStudentIds((current) =>
      current.includes(studentId)
        ? current.filter((item) => item !== studentId)
        : [...current, studentId],
    );
  }

  function toggleVisibleSelection() {
    const visibleIds = filteredStudents
      .filter((student) => !((student.outstandingAcademicBalance ?? 0) > 0 && (student.class?.grade ?? 0) < 10))
      .map((student) => student.id);
    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((studentId) => selectedStudentIds.includes(studentId));
    setSelectedStudentIds((current) => {
      if (allVisibleSelected) return current.filter((studentId) => !visibleIds.includes(studentId));
      return Array.from(new Set([...current, ...visibleIds]));
    });
  }

  function validateStep(stepIndex: number) {
    if (stepIndex === 0) {
      if (!sourceAcademicYearId) return 'Select a source academic year.';
      if (!sourceClassId) return 'Select a current class to continue.';
    }
    if (stepIndex === 1 && selectedStudents.length === 0) {
      return 'Select at least one student.';
    }
    if (stepIndex === 2 && promotableStudents.length > 0 && !targetAcademicYearId) {
      return 'Choose a target academic year.';
    }
    if (stepIndex === 3) {
      const missingTarget = promotableStudents.find((student) => !targetClassByStudent[student.id]);
      if (missingTarget) {
        return `Choose the new class for ${missingTarget.name}.`;
      }
    }
    const blocked = promotableStudents.find((student) => (student.outstandingAcademicBalance ?? 0) > 0);
    if (blocked) {
      return blocked.promotionBlockedReason || `${blocked.name} has outstanding Academic fees.`;
    }
    return '';
  }

  function goToStep(stepIndex: number) {
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
      return;
    }

    for (let index = 0; index < stepIndex; index += 1) {
      const validationError = validateStep(index);
      if (validationError) {
        setError(validationError);
        setCurrentStep(index);
        return;
      }
    }

    setError('');
    setCurrentStep(stepIndex);
  }

  function continueToNextStep() {
    const validationError = validateStep(currentStep);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setCurrentStep((value) => Math.min(value + 1, progressionSteps.length - 1));
  }

  async function refreshWorkspace() {
    const branchId = user?.branchId;
    if (!branchId || !sourceAcademicYearId) return;
    const workspace = await getStudentPromotionWorkspace(branchId, sourceAcademicYearId);
    setClasses(workspace.classes);
    setStudents(workspace.students);
    setSelectedStudentIds([]);
  }

  async function confirmProgression() {
    if (!user?.organizationId || !user.branchId || !user.id) return;
    const finalError = validateStep(0) || validateStep(1) || validateStep(2) || validateStep(3);
    if (finalError) {
      setError(finalError);
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      for (const student of promotableStudents) {
        await promoteStudent({
          organizationId: user.organizationId,
          branchId: user.branchId,
          studentId: student.id,
          sourceClassId: student.classId,
          targetClassId: targetClassByStudent[student.id],
          targetAcademicYearId: targetAcademicYearId,
          actionDate,
          createdBy: user.id,
          notes: notes.trim() || `Promoted from ${classLabel(student.class)}`,
        });
      }

      for (const student of passoutStudents) {
        await passoutStudent({
          organizationId: user.organizationId,
          branchId: user.branchId,
          studentId: student.id,
          sourceClassId: student.classId,
          academicYearId: sourceAcademicYearId,
          actionDate,
          createdBy: user.id,
          notes: notes.trim() || 'Grade 10 passout',
        });
      }

      notifySetupChanged();
      await refreshWorkspace();
      setNotes('');
      setSuccess(
        `${promotableStudents.length} promoted and ${passoutStudents.length} marked as passout.`,
      );
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Progression could not be completed.');
    } finally {
      setSaving(false);
    }
  }

  if (!canManageStudentProgression) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Progression"
          title="Student progression"
          description="This workflow is available only to Principal, Administrator, and Accountant roles."
          actions={<StudentButton tone="ghost" onClick={() => navigate('/students')}><ArrowLeft className="h-4 w-4" />Back to students</StudentButton>}
        />
        <StudentEmptyState
          title="You don’t have access to this workspace"
          description="Ask a principal or accountant to run student promotions, transfers, and passout actions."
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <StudentPageHero
        eyebrow="Progression"
        title="A guided promotion flow instead of a cluttered admin sheet"
        description="Move class groups forward in a calm sequence: source context, student selection, target year, section mapping, then a final preview."
        actions={
          <>
            <StudentButton tone="ghost" onClick={() => navigate('/students')}>
              <ArrowLeft className="h-4 w-4" />
              Back to students
            </StudentButton>
            <StudentButton tone="secondary" onClick={() => navigate('/academic-year')}>
              Manage academic years
            </StudentButton>
          </>
        }
      />

      {error ? (
        <div className="rounded-2xl border border-[rgba(220,38,38,0.16)] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--vn-color-error-600)]">
          {error}
        </div>
      ) : null}
      {success ? (
        <div className="rounded-2xl border border-[rgba(22,163,74,0.16)] bg-[rgba(22,163,74,0.08)] px-4 py-3 text-sm text-[var(--vn-color-success-600)]">
          {success}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="grid gap-4">
          <StudentCard className="p-5">
            <StudentBadge tone="primary">Step {currentStep + 1} of {progressionSteps.length}</StudentBadge>
            <div className="mt-3 text-sm leading-6 text-[var(--vn-text-muted)]">
              Keep the flow sequential so promotions remain auditable and easy to review.
            </div>
          </StudentCard>
          <StudentStepRail steps={progressionSteps} currentStep={currentStep} onStepChange={goToStep} />
          <StudentCard className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-[var(--vn-color-primary-700)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Suggested mapping</div>
                <div className="text-sm text-[var(--vn-text-muted)]">Sections are auto-suggested when the next class already exists.</div>
              </div>
            </div>
          </StudentCard>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StudentMetricCard label="Selected" value={String(selectedStudents.length)} hint="Students in this run" tone="accent" />
            <StudentMetricCard label="Promotable" value={String(promotableStudents.length)} hint="Grades below 10" />
            <StudentMetricCard label="Passout" value={String(passoutStudents.length)} hint="Grade 10 students" />
            <StudentMetricCard label="Target classes" value={String(targetClasses.length)} hint="Available in the selected target year" tone="success" />
            <StudentMetricCard label="Fee blocked" value={String(promotionBlockedStudents.length)} hint="Academic dues must be cleared first" />
          </div>

          <StudentCard>
            <StudentCardHeader
              title={progressionSteps[currentStep].label}
              description={progressionSteps[currentStep].description}
              action={<StudentBadge>{academicYears.find((year) => year.id === sourceAcademicYearId)?.name || 'Source year pending'}</StudentBadge>}
            />

            <div className="grid gap-6 px-5 py-5 lg:px-6">
              {loading ? (
                <div className="grid gap-3">
                  <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                </div>
              ) : null}

              {!loading && currentStep === 0 ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  <StudentField label="Source academic year">
                    <StudentSelect value={sourceAcademicYearId} onChange={(event) => setSourceAcademicYearId(event.target.value)}>
                      <option value="">Select source year</option>
                      {academicYears.map((academicYear) => (
                        <option key={academicYear.id} value={academicYear.id}>{academicYear.name}</option>
                      ))}
                    </StudentSelect>
                  </StudentField>
                  <StudentField label="Current class">
                    <StudentSelect value={sourceClassId} onChange={(event) => setSourceClassId(event.target.value)}>
                      <option value="">Select current class</option>
                      {sourceClasses.map((schoolClass) => (
                        <option key={schoolClass.id} value={schoolClass.id}>{classLabel(schoolClass)}</option>
                      ))}
                    </StudentSelect>
                  </StudentField>
                  <StudentField label="Action date">
                    <StudentInput type="date" value={actionDate} onChange={(event) => setActionDate(event.target.value)} />
                  </StudentField>
                  <StudentField label="Notes">
                    <StudentInput value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Optional context for the audit trail" />
                  </StudentField>
                </div>
              ) : null}

              {!loading && currentStep === 1 ? (
                <div className="grid gap-5">
                  <div className="relative max-w-xl">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vn-text-muted)]" />
                    <StudentInput
                      className="pl-11"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search selected class by student or parent name"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <StudentButton tone="ghost" onClick={toggleVisibleSelection}>
                      <Shuffle className="h-4 w-4" />
                      {filteredStudents.every((student) => selectedStudentIds.includes(student.id)) ? 'Clear visible' : 'Select visible'}
                    </StudentButton>
                    <div className="text-sm text-[var(--vn-text-muted)]">{filteredStudents.length} students in this class</div>
                  </div>

                  {filteredStudents.length === 0 ? (
                    <StudentEmptyState
                      title="No students found for this class"
                      description="Try a different class or clear the search to see the full section."
                    />
                  ) : (
                    <div className="grid gap-3">
                      {filteredStudents.map((student) => {
                        const selected = selectedStudentIds.includes(student.id);
                        const feeBlocked = (student.outstandingAcademicBalance ?? 0) > 0 && (student.class?.grade ?? 0) < 10;
                        return (
                          <button
                            key={student.id}
                            type="button"
                            onClick={() => toggleStudent(student.id)}
                            className={`flex items-center justify-between gap-4 rounded-3xl border px-5 py-4 text-left transition-all ${selected ? 'border-[rgba(37,99,235,0.2)] bg-[rgba(37,99,235,0.06)] shadow-[0_10px_24px_rgba(37,99,235,0.12)]' : feeBlocked ? 'cursor-not-allowed border-[rgba(217,119,6,0.22)] bg-[rgba(217,119,6,0.06)]' : 'border-[rgba(226,232,240,0.9)] bg-white hover:border-[rgba(37,99,235,0.12)]'}`}
                          >
                            <div className="flex items-center gap-4">
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-sm font-semibold text-[var(--vn-color-primary-700)]">
                                {getInitials(student.name)}
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                                <div className="mt-1 text-sm text-[var(--vn-text-muted)]">{student.parent?.name || 'Parent not linked'}</div>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <StudentBadge>{classLabel(student.class)}</StudentBadge>
                              {feeBlocked ? (
                                <StudentBadge tone="warning">Fees due: ₹{Math.round(student.outstandingAcademicBalance).toLocaleString('en-IN')}</StudentBadge>
                              ) : null}
                              <StudentBadge tone={(student.class?.grade ?? 0) >= 10 ? 'warning' : 'success'}>
                                {(student.class?.grade ?? 0) >= 10 ? 'Passout lane' : 'Promotable'}
                              </StudentBadge>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : null}

              {!loading && currentStep === 2 ? (
                <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="grid gap-4">
                    <StudentField label="Target academic year">
                      <StudentSelect value={targetAcademicYearId} onChange={(event) => setTargetAcademicYearId(event.target.value)}>
                        <option value="">Select target year</option>
                        {academicYears
                          .filter((academicYear) => academicYear.id !== sourceAcademicYearId)
                          .map((academicYear) => (
                            <option key={academicYear.id} value={academicYear.id}>{academicYear.name}</option>
                          ))}
                      </StudentSelect>
                    </StudentField>
                    <div className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-4 text-sm leading-6 text-[var(--vn-text-muted)]">
                      Promote students into the next academic year when the next class-section is already configured. Grade 10 students can stay in the same run and will be marked as passout in the preview step.
                    </div>
                  </div>
                  <StudentCard className="p-5">
                    <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Run summary</div>
                    <div className="mt-4 grid gap-3">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-[var(--vn-text-muted)]">Selected students</span>
                        <span className="font-semibold text-[var(--vn-text-default)]">{selectedStudents.length}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-[var(--vn-text-muted)]">Promotable</span>
                        <span className="font-semibold text-[var(--vn-text-default)]">{promotableStudents.length}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-[var(--vn-text-muted)]">Passout</span>
                        <span className="font-semibold text-[var(--vn-text-default)]">{passoutStudents.length}</span>
                      </div>
                    </div>
                  </StudentCard>
                </div>
              ) : null}

              {!loading && currentStep === 3 ? (
                <div className="grid gap-4">
                  {selectedStudents.length === 0 ? (
                    <StudentEmptyState
                      title="Choose students before mapping sections"
                      description="Go back one step and select the students you want in this progression run."
                    />
                  ) : (
                    selectedStudents.map((student) => (
                      <div key={student.id} className="grid gap-4 rounded-3xl border border-[rgba(226,232,240,0.9)] px-5 py-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
                        <div>
                          <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                          <div className="mt-1 text-sm text-[var(--vn-text-muted)]">{classLabel(student.class)}</div>
                        </div>
                        <div className="text-sm text-[var(--vn-text-muted)]">
                          {(student.class?.grade ?? 0) >= 10 ? 'This student will be marked as passout.' : 'Choose the mapped next class-section.'}
                        </div>
                        {(student.class?.grade ?? 0) >= 10 ? (
                          <div className="flex items-center justify-start lg:justify-end">
                            <StudentBadge tone="warning">Passout on confirm</StudentBadge>
                          </div>
                        ) : (
                          <StudentSelect
                            value={targetClassByStudent[student.id] ?? ''}
                            onChange={(event) =>
                              setTargetClassByStudent((current) => ({
                                ...current,
                                [student.id]: event.target.value,
                              }))
                            }
                          >
                            <option value="">Choose new class</option>
                            {targetClasses
                              .filter(
                                (schoolClass) =>
                                  schoolClass.grade === (student.class?.grade ?? 0) + 1 ||
                                  schoolClass.section === student.class?.section,
                              )
                              .map((schoolClass) => (
                                <option key={schoolClass.id} value={schoolClass.id}>{classLabel(schoolClass)}</option>
                              ))}
                          </StudentSelect>
                        )}
                      </div>
                    ))
                  )}
                </div>
              ) : null}

              {!loading && currentStep === 4 ? (
                <div className="grid gap-6">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <StudentMetricCard label="Promote" value={String(promotableStudents.length)} hint="Students moving to next year" tone="accent" />
                    <StudentMetricCard label="Passout" value={String(passoutStudents.length)} hint="Grade 10 students in this run" />
                    <StudentMetricCard label="Action date" value={actionDate} hint="Used in the audit trail" />
                    <StudentMetricCard label="Target year" value={academicYears.find((year) => year.id === targetAcademicYearId)?.name || '—'} hint="Where promotions will land" tone="success" />
                  </div>

                  <div className="grid gap-4 xl:grid-cols-2">
                    <StudentCard className="p-5">
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Promotion preview</div>
                      <div className="mt-4 grid gap-3">
                        {promotableStudents.length === 0 ? (
                          <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-4 text-sm text-[var(--vn-text-muted)]">
                            No promotable students in this run.
                          </div>
                        ) : (
                          promotableStudents.map((student) => (
                            <div key={student.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                                <StudentBadge tone="success">Promote</StudentBadge>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">
                                {classLabel(student.class)} → {classLabel(classes.find((schoolClass) => schoolClass.id === targetClassByStudent[student.id]))}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </StudentCard>

                    <StudentCard className="p-5">
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Passout preview</div>
                      <div className="mt-4 grid gap-3">
                        {passoutStudents.length === 0 ? (
                          <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-4 text-sm text-[var(--vn-text-muted)]">
                            No Grade 10 students selected in this run.
                          </div>
                        ) : (
                          passoutStudents.map((student) => (
                            <div key={student.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                                <StudentBadge tone="warning">Passout</StudentBadge>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">{classLabel(student.class)}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </StudentCard>
                  </div>

                  <StudentField label="Audit note">
                    <StudentTextarea
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Optional note for the promotion or passout audit trail"
                    />
                  </StudentField>
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(226,232,240,0.9)] px-5 py-4 lg:px-6">
              <div className="text-sm text-[var(--vn-text-muted)]">
                {currentStep === progressionSteps.length - 1
                  ? 'Review the progression carefully before confirming.'
                  : 'Finish this stage cleanly, then move to the next step.'}
              </div>
              <div className="flex flex-wrap gap-3">
                {currentStep > 0 ? (
                  <StudentButton tone="ghost" onClick={() => setCurrentStep((value) => value - 1)}>
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </StudentButton>
                ) : null}
                {currentStep < progressionSteps.length - 1 ? (
                  <StudentButton onClick={continueToNextStep}>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </StudentButton>
                ) : (
                  <StudentButton loading={saving} disabled={saving} onClick={confirmProgression}>
                    <CheckCircle2 className="h-4 w-4" />
                    Confirm progression
                  </StudentButton>
                )}
              </div>
            </div>
          </StudentCard>

          <StudentCard>
            <StudentCardHeader
              title="Exit history"
              description="Use the same clean language for transfer and passout records instead of a raw ledger table."
              action={
                <div className="flex gap-2">
                  <StudentButton tone={historyStatus === 'passout' ? 'secondary' : 'ghost'} className="px-3 py-2" onClick={() => setHistoryStatus('passout')}>
                    Passout
                  </StudentButton>
                  <StudentButton tone={historyStatus === 'transferred' ? 'secondary' : 'ghost'} className="px-3 py-2" onClick={() => setHistoryStatus('transferred')}>
                    Transferred
                  </StudentButton>
                </div>
              }
            />
            <div className="grid gap-3 px-5 py-5 lg:px-6">
              {historyLoading ? (
                <>
                  <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                </>
              ) : historyRecords.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-5 text-sm text-[var(--vn-text-muted)]">
                  No {historyStatus} records found for this academic year.
                </div>
              ) : (
                historyRecords.map((record) => (
                  <div key={record.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{record.student.name}</div>
                      <StudentBadge tone={historyStatus === 'passout' ? 'warning' : 'primary'}>{record.status}</StudentBadge>
                    </div>
                    <div className="mt-2 text-sm text-[var(--vn-text-muted)]">
                      {formatDate(record.actionDate)} · {record.previousClass ? classLabel(record.previousClass) : 'Class not recorded'}
                    </div>
                    {record.notes ? <div className="mt-3 text-sm text-[var(--vn-text-muted)]">{record.notes}</div> : null}
                  </div>
                ))
              )}
            </div>
          </StudentCard>
        </div>
      </div>
    </div>
  );
}
