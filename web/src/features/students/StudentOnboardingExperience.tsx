import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Phone,
  Save,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../auth/AuthProvider';
import {
  createStudent,
  getBranchStudents,
  getPrincipalSetup,
  updateStudent,
  type AcademicYearRecord,
  type ClassRecord,
  type StudentRecord,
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
  StudentPageHero,
  StudentSelect,
  StudentStepRail,
} from './student-ui';
import { notifyToast } from '../../components/Toast';
import {
  STUDENT_ONBOARDING_DRAFT_KEY,
  buildStudentMetadata,
  categoryOptions,
  createEmptyStudentAdmissionForm,
  genderOptions,
  getAvailableGrades,
  getAvailableSections,
  getResolvedClassId,
  getStepIndex,
  isValidIndianPhone,
  normalizeIndianPhone,
  parseStudentMetadata,
  religionOptions,
  studentAdmissionSteps,
  suggestAdmissionNumber,
  type StudentAdmissionForm,
  validateStudentAdmissionStep,
} from './student-utils';

function infoNote(message: string) {
  return (
    <div className="rounded-2xl border border-[rgba(37,99,235,0.12)] bg-[rgba(37,99,235,0.06)] px-4 py-3 text-sm leading-6 text-[var(--vn-text-muted)]">
      {message}
    </div>
  );
}

function mergeDraft(base: StudentAdmissionForm, raw: string | null) {
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<StudentAdmissionForm>;
    return { ...base, ...parsed };
  } catch {
    return base;
  }
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vn-text-muted)]">{label}</div>
      <div className="mt-2 text-sm font-medium text-[var(--vn-text-default)]">{value || 'Not provided'}</div>
    </div>
  );
}

function resolveOptionValue(value: string | null | undefined, options: readonly string[]) {
  const normalized = value?.trim();
  if (!normalized) return '';
  return options.find((option) => option.toLowerCase() === normalized.toLowerCase()) ?? normalized;
}

export default function StudentOnboardingExperience() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthContext();
  const editingStudentId = new URLSearchParams(location.search).get('studentId') || '';
  const isEditing = editingStudentId.length > 0;

  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<StudentAdmissionForm>(() =>
    isEditing
      ? createEmptyStudentAdmissionForm()
      : mergeDraft(createEmptyStudentAdmissionForm(), typeof window === 'undefined' ? null : localStorage.getItem(STUDENT_ONBOARDING_DRAFT_KEY)),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [draftStatus, setDraftStatus] = useState('');
  const [admissionManuallyEdited, setAdmissionManuallyEdited] = useState(Boolean(form.admissionNumber));
  const formTopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId) return;
    let isMounted = true;

    (async () => {
      setLoading(true);
      try {
        const [setup, studentData] = await Promise.all([
          getPrincipalSetup(branchId),
          getBranchStudents(branchId, undefined, 1200),
        ]);
        if (!isMounted) return;
        setAcademicYears(setup.academicYears);
        setClasses(setup.classes);
        setStudents(studentData.students);

        const editingStudent = studentData.students.find((student) => student.id === editingStudentId);
        if (editingStudent) {
          const studentMetadata = parseStudentMetadata(editingStudent.parentHighestQualification);
          const editableStudent = editingStudent as StudentRecord & {
            category?: string | null;
            religion?: string | null;
          };
          const editingClass = setup.classes.find((schoolClass) => schoolClass.id === editingStudent.classId);
          const savedParentPhone = normalizeIndianPhone(editingStudent.parentPhone ?? '');
          const savedMotherPhone = normalizeIndianPhone(studentMetadata.motherPhone);
          const editableFatherPhone =
            studentMetadata.fatherPhone ||
            (savedParentPhone && savedParentPhone !== savedMotherPhone ? savedParentPhone : '');
          setForm((current) => ({
            ...createEmptyStudentAdmissionForm(),
            name: editingStudent.name,
            dob: editingStudent.dob || '',
            gender: resolveOptionValue(editingStudent.gender, genderOptions),
            category: resolveOptionValue(editableStudent.category || studentMetadata.category, categoryOptions),
            fatherName: editingStudent.fatherName || '',
            motherName: editingStudent.motherName || '',
            fatherPhone: editableFatherPhone,
            fatherEmail: editingStudent.parentEmail || '',
            motherPhone: studentMetadata.motherPhone,
            motherEmail: studentMetadata.motherEmail,
            emergencyContactPhone: studentMetadata.emergencyContactPhone || editableFatherPhone,
            guardianEmail: '',
            academicYearId: editingClass?.academicYearId || current.academicYearId,
            classGrade: editingClass ? String(editingClass.grade) : current.classGrade,
            section: editingClass?.section || current.section,
            admissionNumber: editingStudent.admissionNumber || '',
            aadhaarNumber: editingStudent.aadhaarNumber || '',
            religion: resolveOptionValue(editableStudent.religion || studentMetadata.religion, religionOptions),
            transferCertificateId: editingStudent.transferCertificateId || '',
            previousSchool: editingStudent.previousSchool || '',
          }));
          setAdmissionManuallyEdited(Boolean(editingStudent.admissionNumber));
        } else if (isEditing) {
          setSubmitError('This student record was not found in the current branch. Go back to Students and open it again.');
        } else if (!form.academicYearId) {
          const activeYear = setup.academicYears.find((year) => year.isActive) ?? setup.academicYears[0];
          if (activeYear) {
            setForm((current) => ({ ...current, academicYearId: current.academicYearId || activeYear.id }));
          }
        }
      } catch (error) {
        if (!isMounted) return;
        setSubmitError(error instanceof Error ? error.message : 'Unable to load admission setup.');
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [editingStudentId, user?.branchId]);

  const availableGrades = useMemo(
    () => getAvailableGrades(classes, form.academicYearId),
    [classes, form.academicYearId],
  );
  const availableSections = useMemo(
    () => getAvailableSections(classes, form.academicYearId, form.classGrade),
    [classes, form.academicYearId, form.classGrade],
  );
  const resolvedClassId = useMemo(() => getResolvedClassId(form, classes), [classes, form]);
  const activeStepId = studentAdmissionSteps[currentStep]?.id ?? 'basic';
  const selectedAcademicYear = academicYears.find((item) => item.id === form.academicYearId);
  const resolvedPrimaryPhone = useMemo(
    () => normalizeIndianPhone(form.fatherPhone),
    [form.fatherPhone],
  );
  const resolvedPrimaryEmail = useMemo(
    () =>
      form.fatherEmail.trim() ||
      (form.hasGuardian ? form.guardianEmail.trim() : '') ||
      form.motherEmail.trim(),
    [form.fatherEmail, form.guardianEmail, form.hasGuardian, form.motherEmail],
  );
  const resolvedEmergencyContact = useMemo(
    () => normalizeIndianPhone(form.emergencyContactPhone || form.fatherPhone),
    [form.emergencyContactPhone, form.fatherPhone],
  );

  useEffect(() => {
    if (form.classGrade && !availableGrades.includes(Number(form.classGrade))) {
      setForm((current) => ({ ...current, classGrade: '', section: '' }));
    }
  }, [availableGrades, form.classGrade]);

  useEffect(() => {
    if (form.section && !availableSections.includes(form.section)) {
      setForm((current) => ({ ...current, section: '' }));
    }
  }, [availableSections, form.section]);

  useEffect(() => {
    if (admissionManuallyEdited) return;
    const suggestion = suggestAdmissionNumber({
      academicYears,
      classes,
      students,
      academicYearId: form.academicYearId,
      classGrade: form.classGrade,
      section: form.section,
    });
    if (!suggestion) return;
    setForm((current) => ({ ...current, admissionNumber: suggestion }));
  }, [
    academicYears,
    admissionManuallyEdited,
    classes,
    form.academicYearId,
    form.classGrade,
    form.section,
    students,
  ]);

  function updateForm<K extends keyof StudentAdmissionForm>(key: K, value: StudentAdmissionForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
    setSubmitError('');
  }

  function scrollAdmissionFormToTop() {
    window.requestAnimationFrame(() => {
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function saveDraft() {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STUDENT_ONBOARDING_DRAFT_KEY, JSON.stringify(form));
    setDraftStatus(`Draft saved at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`);
  }

  function validateAndMove(stepIndex: number) {
    const nextErrors = validateStudentAdmissionStep(studentAdmissionSteps[stepIndex].id, form, {
      classes,
      students,
      editingStudentId,
    });
    setErrors(nextErrors);
    return nextErrors;
  }

  function goNext() {
    const nextErrors = validateAndMove(currentStep);
    if (Object.keys(nextErrors).length > 0) {
      scrollAdmissionFormToTop();
      return;
    }
    setCurrentStep((value) => Math.min(value + 1, studentAdmissionSteps.length - 1));
    scrollAdmissionFormToTop();
  }

  function goToStep(targetIndex: number) {
    if (targetIndex <= currentStep) {
      setCurrentStep(targetIndex);
      scrollAdmissionFormToTop();
      return;
    }

    for (let index = 0; index < targetIndex; index += 1) {
      const nextErrors = validateAndMove(index);
      if (Object.keys(nextErrors).length > 0) {
        setCurrentStep(index);
        scrollAdmissionFormToTop();
        return;
      }
    }

    setCurrentStep(targetIndex);
    scrollAdmissionFormToTop();
  }

  async function submitStudent() {
    if (!user?.branchId || !user.organizationId) return;

    const stepErrors = studentAdmissionSteps.map((step) =>
      validateStudentAdmissionStep(step.id, form, {
        classes,
        students,
        editingStudentId,
      }),
    );
    const firstInvalidStep = stepErrors.findIndex((entry) => Object.keys(entry).length > 0);
    if (firstInvalidStep >= 0) {
      setErrors(stepErrors[firstInvalidStep]);
      setCurrentStep(firstInvalidStep);
      scrollAdmissionFormToTop();
      return;
    }

    if (!resolvedClassId) {
      setErrors({ section: 'Please finish class placement before submitting.' });
      setCurrentStep(getStepIndex('academic'));
      scrollAdmissionFormToTop();
      return;
    }

    setSaving(true);
    setSubmitError('');

    try {
      let studentId = editingStudentId;
      const existingStudent = students.find((student) => student.id === editingStudentId);
      const parentMetadata = buildStudentMetadata(existingStudent?.parentHighestQualification, {
        category: form.category,
        religion: form.religion,
        fatherPhone: form.fatherPhone,
        motherPhone: form.motherPhone,
        motherEmail: form.motherEmail,
        emergencyContactPhone: form.emergencyContactPhone || form.fatherPhone,
      });
      if (isEditing) {
        await updateStudent({
          studentId: editingStudentId,
          classId: resolvedClassId,
          name: form.name.trim(),
          dob: form.dob || null,
          gender: form.gender.toLowerCase(),
          category: form.category || null,
          admissionNumber: form.admissionNumber.trim(),
          fatherName: form.fatherName.trim() || form.guardianName.trim(),
          motherName: form.motherName.trim(),
          parentPhone: resolvedPrimaryPhone,
          parentEmail: resolvedPrimaryEmail || null,
          aadhaarNumber: form.aadhaarNumber.replace(/\D/g, '') || null,
          religion: form.religion || null,
          transferCertificateId: form.transferCertificateId.trim() || null,
          previousSchool: form.previousSchool.trim() || null,
          parentHighestQualification: parentMetadata,
        });
      } else {
        const result = await createStudent({
          organizationId: user.organizationId,
          branchId: user.branchId,
          classId: resolvedClassId,
          name: form.name.trim(),
          dob: form.dob,
          gender: form.gender.toLowerCase(),
          category: form.category || undefined,
          admissionNumber: form.admissionNumber.trim(),
          fatherName: form.fatherName.trim() || form.guardianName.trim(),
          motherName: form.motherName.trim(),
          parentPhone: resolvedPrimaryPhone,
          parentEmail: resolvedPrimaryEmail || undefined,
          aadhaarNumber: form.aadhaarNumber.replace(/\D/g, '') || undefined,
          religion: form.religion || undefined,
          transferCertificateId: form.transferCertificateId.trim() || undefined,
          previousSchool: form.previousSchool.trim() || undefined,
          parentHighestQualification: parentMetadata,
        });
        studentId = result.student_insert.id;
      }

      if (!studentId) {
        throw new Error('Student could not be resolved after save.');
      }

      notifySetupChanged();
      if (typeof window !== 'undefined') localStorage.removeItem(STUDENT_ONBOARDING_DRAFT_KEY);
      notifyToast({
        message: isEditing ? 'Student details updated successfully.' : 'Student created successfully.',
        type: 'success',
      });
      navigate(`/students/profile?studentId=${studentId}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save student right now.';
      setSubmitError(message);
      notifyToast({ message, type: 'error', duration: 8000 });
    } finally {
      setSaving(false);
    }
  }

  const dependencyMissing = academicYears.length === 0 || classes.length === 0;

  if (loading) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Admissions"
          title="Build admissions like a premium SaaS workflow"
          description="Loading the branch setup, classes, and current student registry."
        />
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <StudentCard className="h-[540px] animate-pulse bg-[var(--vn-surface-muted)]" />
          <StudentCard className="h-[540px] animate-pulse bg-[var(--vn-surface-muted)]" />
        </div>
      </div>
    );
  }

  if (dependencyMissing) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Admissions"
          title="Student onboarding needs the academic structure first"
          description="Academic years and class sections are the foundation for a calm, guided admission flow."
          actions={
            <StudentButton tone="secondary" onClick={() => navigate('/classes')}>
              Configure classes
            </StudentButton>
          }
        />
        <StudentEmptyState
          title="Set up academic years and classes before admitting students"
          description="Once the branch has an academic year and at least one class-section, this onboarding flow will automatically unlock the academic placement step and smart admission numbering."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <StudentButton onClick={() => navigate('/academic-year')}>Academic years</StudentButton>
              <StudentButton tone="ghost" onClick={() => navigate('/classes')}>Classes & sections</StudentButton>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <StudentPageHero
        eyebrow="Admissions"
        title={isEditing ? 'Edit student details in a calm, guided workflow' : 'Student onboarding that feels calm, guided, and premium'}
        description={isEditing
          ? 'Update core student details, placement, and language selections without dropping into a crowded edit form.'
          : 'Move through the admission in focused steps, keep the form airy, and review everything before it hits the student register.'}
        actions={
          <>
            <StudentButton tone="ghost" onClick={() => navigate('/students')}>
              <ArrowLeft className="h-4 w-4" />
              Back to students
            </StudentButton>
            <StudentButton tone="secondary" onClick={saveDraft}>
              <Save className="h-4 w-4" />
              Save draft
            </StudentButton>
          </>
        }
      />

      {submitError ? (
        <div className="rounded-2xl border border-[rgba(220,38,38,0.16)] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--vn-color-error-600)]">
          {submitError}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="grid gap-4">
          <StudentCard className="p-4">
            <StudentBadge tone="primary">Step {currentStep + 1} of {studentAdmissionSteps.length}</StudentBadge>
            <div className="mt-3 text-sm leading-6 text-[var(--vn-text-muted)]">
              Keep the process uncluttered: finish one section well, then move on.
            </div>
            {draftStatus ? <div className="mt-4 text-xs font-medium text-[var(--vn-color-success-600)]">{draftStatus}</div> : null}
          </StudentCard>

          <StudentStepRail steps={studentAdmissionSteps} currentStep={currentStep} onStepChange={goToStep} />

          <StudentCard className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-[var(--vn-color-primary-700)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Smart admission number</div>
                <div className="text-sm text-[var(--vn-text-muted)]">Generated from year, grade, and section.</div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-[var(--vn-surface-muted)] px-4 py-3 text-sm font-semibold text-[var(--vn-text-default)]">
              {form.admissionNumber || 'Choose academic placement to generate'}
            </div>
          </StudentCard>
        </div>

        <div className="min-w-0">
          <div ref={formTopRef} className="scroll-mt-24" />
          <StudentCard className="overflow-hidden">
          <StudentCardHeader
            title={studentAdmissionSteps[currentStep].label}
            description={studentAdmissionSteps[currentStep].description}
            action={<StudentBadge>{selectedAcademicYear?.name || 'Academic year pending'}</StudentBadge>}
          />

          <div className="grid gap-6 px-5 py-5 lg:px-6 lg:py-6">
            {activeStepId === 'basic' ? (
              <>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <StudentCard className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-[var(--vn-color-primary-700)]">
                        <UserRound className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Identity first</div>
                        <div className="text-xs text-[var(--vn-text-muted)]">Keep the opening step short.</div>
                      </div>
                    </div>
                  </StudentCard>
                  <StudentCard className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(79,70,229,0.08)] text-[var(--vn-color-secondary-600)]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Inline validation</div>
                        <div className="text-xs text-[var(--vn-text-muted)]">No reload-based form errors.</div>
                      </div>
                    </div>
                  </StudentCard>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <StudentField label="Student name" required error={errors.name}>
                    <StudentInput value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Aarav Sharma" />
                  </StudentField>
                  <StudentField label="Date of birth" required error={errors.dob}>
                    <StudentInput type="date" value={form.dob} onChange={(event) => updateForm('dob', event.target.value)} />
                  </StudentField>
                  <StudentField label="Gender" required error={errors.gender}>
                    <StudentSelect value={form.gender} onChange={(event) => updateForm('gender', event.target.value)}>
                      <option value="">Select gender</option>
                      {genderOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </StudentSelect>
                  </StudentField>
                  <StudentField label="Category" required error={errors.category}>
                    <StudentSelect value={form.category} onChange={(event) => updateForm('category', event.target.value)}>
                      <option value="">Select category</option>
                      {categoryOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </StudentSelect>
                  </StudentField>
                </div>
              </>
            ) : null}

            {activeStepId === 'family' ? (
              <>
                {infoNote('Keep father and mother contact numbers separately. Father phone is the default school contact for the current schema, and emergency contact can be edited below.')}
                <div className="grid gap-5 xl:grid-cols-2">
                  <StudentCard className="p-5">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-[var(--vn-color-primary-700)]">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Father details</div>
                        <div className="text-xs text-[var(--vn-text-muted)]">This becomes the primary school contact.</div>
                      </div>
                    </div>
                    <div className="grid gap-4">
                      <StudentField label="Father name" required={!form.hasGuardian} error={errors.fatherName}>
                        <StudentInput value={form.fatherName} onChange={(event) => updateForm('fatherName', event.target.value)} placeholder="Rakesh Sharma" />
                      </StudentField>
                      <StudentField label="Father phone" required hint="Primary contact" error={errors.fatherPhone}>
                        <StudentInput value={form.fatherPhone} onChange={(event) => updateForm('fatherPhone', event.target.value)} placeholder="+91 98765 43210" />
                      </StudentField>
                      <StudentField label="Father email" error={errors.fatherEmail}>
                        <StudentInput type="email" value={form.fatherEmail} onChange={(event) => updateForm('fatherEmail', event.target.value)} placeholder="father@example.com" />
                      </StudentField>
                    </div>
                  </StudentCard>

                  <StudentCard className="p-5">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(79,70,229,0.08)] text-[var(--vn-color-secondary-600)]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Mother details</div>
                        <div className="text-xs text-[var(--vn-text-muted)]">Secondary contact, optional for admission submit.</div>
                      </div>
                    </div>
                    <div className="grid gap-4">
                      <StudentField label="Mother name">
                        <StudentInput value={form.motherName} onChange={(event) => updateForm('motherName', event.target.value)} placeholder="Priya Sharma" />
                      </StudentField>
                      <StudentField label="Mother phone" hint="Secondary contact" error={errors.motherPhone}>
                        <StudentInput value={form.motherPhone} onChange={(event) => updateForm('motherPhone', event.target.value)} placeholder="+91 91234 56789" />
                      </StudentField>
                      <StudentField label="Mother email" error={errors.motherEmail}>
                        <StudentInput type="email" value={form.motherEmail} onChange={(event) => updateForm('motherEmail', event.target.value)} placeholder="mother@example.com" />
                      </StudentField>
                    </div>
                  </StudentCard>
                </div>

                <StudentCard className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Guardian details</div>
                      <div className="text-sm text-[var(--vn-text-muted)]">Only open this when a guardian needs to be recorded for the admission flow.</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateForm('hasGuardian', !form.hasGuardian)}
                      className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-all ${form.hasGuardian ? 'bg-[rgba(37,99,235,0.12)] text-[var(--vn-color-primary-700)]' : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-muted)]'}`}
                    >
                      {form.hasGuardian ? 'Guardian enabled' : 'Add guardian'}
                    </button>
                  </div>

                  {form.hasGuardian ? (
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <StudentField label="Guardian name" required error={errors.guardianName}>
                        <StudentInput value={form.guardianName} onChange={(event) => updateForm('guardianName', event.target.value)} placeholder="Sunita Verma" />
                      </StudentField>
                      <StudentField label="Guardian phone" required error={errors.guardianPhone}>
                        <StudentInput value={form.guardianPhone} onChange={(event) => updateForm('guardianPhone', event.target.value)} placeholder="+91 99887 77665" />
                      </StudentField>
                      <StudentField label="Guardian email" error={errors.guardianEmail}>
                        <StudentInput type="email" value={form.guardianEmail} onChange={(event) => updateForm('guardianEmail', event.target.value)} placeholder="guardian@example.com" />
                      </StudentField>
                    </div>
                  ) : null}
                </StudentCard>
                <StudentCard className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[rgba(22,163,74,0.08)] text-[var(--vn-color-success-600)]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="grid gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Emergency contact</div>
                        <div className="mt-2 text-sm leading-6 text-[var(--vn-text-muted)]">
                          Defaults to father phone, but school staff can change it to mother, guardian, or another reachable number.
                        </div>
                      </div>
                      <StudentField label="Emergency phone" error={errors.emergencyContactPhone}>
                        <StudentInput
                          value={form.emergencyContactPhone || form.fatherPhone}
                          onChange={(event) => updateForm('emergencyContactPhone', event.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </StudentField>
                    </div>
                  </div>
                </StudentCard>
              </>
            ) : null}

            {activeStepId === 'academic' ? (
              <>
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
                  <div className="grid gap-4 md:grid-cols-2">
                    <StudentField label="Academic year" required error={errors.academicYearId}>
                      <StudentSelect value={form.academicYearId} onChange={(event) => updateForm('academicYearId', event.target.value)}>
                        <option value="">Select academic year</option>
                        {academicYears.map((year) => (
                          <option key={year.id} value={year.id}>
                            {year.name}{year.isActive ? ' (Active)' : ''}
                          </option>
                        ))}
                      </StudentSelect>
                    </StudentField>
                    <StudentField label="Class" required error={errors.classGrade}>
                      <StudentSelect value={form.classGrade} onChange={(event) => updateForm('classGrade', event.target.value)} disabled={!form.academicYearId}>
                        <option value="">Select class</option>
                        {availableGrades.map((grade) => (
                          <option key={grade} value={grade}>Grade {grade}</option>
                        ))}
                      </StudentSelect>
                    </StudentField>
                    <StudentField label="Section" required error={errors.section}>
                      <StudentSelect value={form.section} onChange={(event) => updateForm('section', event.target.value)} disabled={!form.classGrade}>
                        <option value="">Select section</option>
                        {availableSections.map((section) => (
                          <option key={section} value={section}>{section}</option>
                        ))}
                      </StudentSelect>
                    </StudentField>
                    <StudentField label="Admission number" required hint="Editable after auto-generation" error={errors.admissionNumber}>
                      <StudentInput
                        value={form.admissionNumber}
                        onChange={(event) => {
                          setAdmissionManuallyEdited(true);
                          updateForm('admissionNumber', event.target.value.toUpperCase());
                        }}
                        placeholder="VN-2026-08A-001"
                      />
                    </StudentField>
                  </div>

                  <StudentCard className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(79,70,229,0.08)] text-[var(--vn-color-secondary-600)]">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Placement preview</div>
                        <div className="text-sm text-[var(--vn-text-muted)]">Useful before fees and timetable setup continue.</div>
                      </div>
                    </div>
                    <div className="mt-5 grid gap-3">
                      <ReviewItem label="Academic year" value={selectedAcademicYear?.name || ''} />
                      <ReviewItem label="Placement" value={form.classGrade && form.section ? `Grade ${form.classGrade} · Section ${form.section}` : ''} />
                      <ReviewItem label="Class status" value={resolvedClassId ? 'Configured and ready' : 'Choose a configured class-section'} />
                    </div>
                  </StudentCard>
                </div>

                {form.classGrade ? (
                  infoNote('Subjects are managed at the class level through syllabus and timetable. Student-wise language assignment is not required in this admission flow.')
                ) : null}
              </>
            ) : null}

            {activeStepId === 'additional' ? (
              <>
                {infoNote('Aadhaar, religion, and transfer context stay accessible here without interrupting the parent / guardian contact flow.')}
                <div className="grid gap-4 md:grid-cols-2">
                  <StudentField label="Aadhaar" error={errors.aadhaarNumber}>
                    <StudentInput value={form.aadhaarNumber} onChange={(event) => updateForm('aadhaarNumber', event.target.value)} placeholder="1234 5678 9123" />
                  </StudentField>
                  <StudentField label="Religion">
                    <StudentSelect value={form.religion} onChange={(event) => updateForm('religion', event.target.value)}>
                      <option value="">Select religion</option>
                      {religionOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </StudentSelect>
                  </StudentField>
                  <StudentField label="Transfer certificate ID">
                    <StudentInput value={form.transferCertificateId} onChange={(event) => updateForm('transferCertificateId', event.target.value)} placeholder="TC-2026-014" />
                  </StudentField>
                  <StudentField label="Previous school">
                    <StudentInput value={form.previousSchool} onChange={(event) => updateForm('previousSchool', event.target.value)} placeholder="Vidya Public School" />
                  </StudentField>
                </div>
              </>
            ) : null}

            {activeStepId === 'review' ? (
              <div className="grid gap-6">
                <div className="grid gap-4 lg:grid-cols-2">
                  <StudentCard className="p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <BookOpen className="h-5 w-5 text-[var(--vn-color-primary-700)]" />
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Student summary</div>
                    </div>
                    <div className="grid gap-3">
                      <ReviewItem label="Student name" value={form.name} />
                      <ReviewItem label="DOB" value={form.dob} />
                      <ReviewItem label="Gender" value={form.gender} />
                      <ReviewItem label="Category" value={form.category} />
                      <ReviewItem label="Admission number" value={form.admissionNumber} />
                    </div>
                  </StudentCard>

                  <StudentCard className="p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <Users className="h-5 w-5 text-[var(--vn-color-secondary-600)]" />
                      <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Parent & contact summary</div>
                    </div>
                    <div className="grid gap-3">
                      <ReviewItem label="Father" value={form.fatherName || form.guardianName} />
                      <ReviewItem label="Father phone" value={resolvedPrimaryPhone} />
                      <ReviewItem label="Father email" value={form.fatherEmail} />
                      <ReviewItem label="Mother" value={form.motherName} />
                      <ReviewItem label="Mother phone" value={normalizeIndianPhone(form.motherPhone)} />
                      <ReviewItem label="Mother email" value={form.motherEmail} />
                      <ReviewItem label="Guardian" value={form.hasGuardian ? form.guardianName : 'Not added'} />
                      <ReviewItem label="Guardian phone" value={form.hasGuardian ? normalizeIndianPhone(form.guardianPhone) : ''} />
                      <ReviewItem label="Guardian email" value={form.hasGuardian ? form.guardianEmail : ''} />
                    </div>
                  </StudentCard>
                </div>

                <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
                  <StudentCard className="p-5">
                    <div className="mb-4 text-sm font-semibold text-[var(--vn-text-strong)]">Academic placement</div>
                    <div className="grid gap-3 md:grid-cols-3">
                      <ReviewItem label="Academic year" value={selectedAcademicYear?.name || ''} />
                      <ReviewItem label="Class" value={form.classGrade ? `Grade ${form.classGrade}` : ''} />
                      <ReviewItem label="Section" value={form.section} />
                    </div>
                  </StudentCard>

                  <StudentCard className="p-5">
                    <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Submit readiness</div>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-[var(--vn-text-muted)]">
                      <div>Primary school contact saves as <span className="font-semibold text-[var(--vn-text-default)]">{resolvedPrimaryPhone || 'pending'}</span>.</div>
                      <div>Emergency contact saves as <span className="font-semibold text-[var(--vn-text-default)]">{resolvedEmergencyContact || 'pending'}</span>.</div>
                      <div>Primary school email resolves to <span className="font-semibold text-[var(--vn-text-default)]">{resolvedPrimaryEmail || 'pending'}</span>.</div>
                      <div className={`font-semibold ${isValidIndianPhone(form.fatherPhone) && resolvedClassId ? 'text-[var(--vn-color-success-600)]' : 'text-[var(--vn-color-warning-600)]'}`}>
                        {isValidIndianPhone(form.fatherPhone) && resolvedClassId ? 'Ready to create the student record.' : 'Resolve the highlighted details before submitting.'}
                      </div>
                    </div>
                  </StudentCard>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(226,232,240,0.9)] px-5 py-4 lg:px-6">
            <div className="text-sm text-[var(--vn-text-muted)]">
              {currentStep === studentAdmissionSteps.length - 1
                ? isEditing
                  ? 'Review the record once, then save the student updates.'
                  : 'Review the record once, then create the student.'
                : 'Move forward only when this section looks clean.'}
            </div>
            <div className="flex flex-wrap gap-3">
              <StudentButton tone="ghost" onClick={saveDraft}>
                <Save className="h-4 w-4" />
                Save draft
              </StudentButton>
              {currentStep > 0 ? (
                <StudentButton
                  tone="ghost"
                  onClick={() => {
                    setCurrentStep((value) => value - 1);
                    scrollAdmissionFormToTop();
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </StudentButton>
              ) : null}
              {currentStep < studentAdmissionSteps.length - 1 ? (
                <StudentButton onClick={goNext}>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </StudentButton>
              ) : (
                <StudentButton onClick={submitStudent} loading={saving} disabled={saving}>
                  <CheckCircle2 className="h-4 w-4" />
                  {isEditing ? 'Save student' : 'Create student'}
                </StudentButton>
              )}
            </div>
          </div>
          </StudentCard>
        </div>
      </div>
    </div>
  );
}
