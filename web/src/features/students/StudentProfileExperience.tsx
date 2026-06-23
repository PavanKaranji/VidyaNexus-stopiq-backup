import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  GraduationCap,
  Mail,
  MoveRight,
  Phone,
  SquarePen,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../auth/AuthProvider';
import {
  getBranchStudents,
  getClassAttendanceByDate,
  getFeeManagementWorkspace,
  getPrincipalSetup,
  getStudentExitRecords,
  getStudentPromotionWorkspace,
  transferStudent,
  type ClassRecord,
  type ClassSubjectRecord,
  type FeeManagementWorkspace,
  type StudentRecord,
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
  StudentModal,
  StudentPageHero,
  StudentTabs,
  StudentTextarea,
} from './student-ui';
import {
  formatClassLabel,
  formatDate,
  getInitials,
  getLastNDates,
  parseStudentMetadata,
} from './student-utils';

type ProfileTab = 'overview' | 'academic' | 'fees' | 'attendance';

type AcademicState = {
  loading: boolean;
  loaded: boolean;
  records: Array<{
    id: string;
    actionDate: string;
    status: string;
    action?: string | null;
    notes?: string | null;
    schoolClass?: { grade: number; section: string } | null;
    previousClass?: { grade: number; section: string } | null;
  }>;
  subjects: ClassSubjectRecord[];
};

type FeeState = {
  loading: boolean;
  loaded: boolean;
  workspace: FeeManagementWorkspace | null;
};

type AttendanceState = {
  loading: boolean;
  loaded: boolean;
  records: Array<{ date: string; status: string }>;
};

function getStatusTone(status: string): 'neutral' | 'primary' | 'success' | 'warning' | 'danger' {
  const normalized = status.toLowerCase();
  if (normalized === 'active' || normalized === 'present') return 'success';
  if (normalized === 'transferred' || normalized === 'late') return 'warning';
  if (normalized === 'passout' || normalized === 'absent') return 'primary';
  return 'neutral';
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function DataPoint({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[rgba(226,232,240,0.9)] bg-[var(--vn-surface-card)] px-4 py-3">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vn-text-muted)]">{label}</div>
      <div className="mt-2 text-sm font-medium text-[var(--vn-text-default)]">{value || 'Not provided'}</div>
    </div>
  );
}

export default function StudentProfileExperience() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthContext();

  const queryString =
    location.search || (typeof window !== 'undefined' ? window.location.search : '');
  const selectedStudentId =
    new URLSearchParams(queryString).get('studentId') ||
    ((location.state as { studentId?: string } | null)?.studentId ?? '');

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [classSubjects, setClassSubjects] = useState<ClassSubjectRecord[]>([]);
  const [academicYears, setAcademicYears] = useState<Array<{ id: string; name: string; isActive: boolean }>>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [academicState, setAcademicState] = useState<AcademicState>({
    loading: false,
    loaded: false,
    records: [],
    subjects: [],
  });
  const [feeState, setFeeState] = useState<FeeState>({
    loading: false,
    loaded: false,
    workspace: null,
  });
  const [attendanceState, setAttendanceState] = useState<AttendanceState>({
    loading: false,
    loaded: false,
    records: [],
  });
  const [error, setError] = useState('');
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferDate, setTransferDate] = useState(today());
  const [transferReason, setTransferReason] = useState('');
  const [transferSaving, setTransferSaving] = useState(false);

  const loadProfileData = useCallback(async (options?: { silent?: boolean }) => {
    const branchId = user?.branchId;
    if (!branchId) return;
    if (!options?.silent) setLoading(true);
    setError('');
    try {
      const [studentData, setup] = await Promise.all([
        getBranchStudents(branchId, undefined, 1200),
        getPrincipalSetup(branchId),
      ]);
      setStudents(studentData.students);
      setClasses(setup.classes);
      setClassSubjects(setup.classSubjects);
      setAcademicYears(setup.academicYears.map((year) => ({ id: year.id, name: year.name, isActive: year.isActive })));
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Unable to load student profile.');
    } finally {
      if (!options?.silent) setLoading(false);
    }
  }, [user?.branchId]);

  useEffect(() => {
    void loadProfileData();
  }, [loadProfileData]);

  useSetupRefresh(() => {
    void loadProfileData({ silent: true });
  });

  const student = useMemo(
    () => students.find((candidate) => candidate.id === selectedStudentId) ?? null,
    [selectedStudentId, students],
  );

  const classById = useMemo(
    () => new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass])),
    [classes],
  );

  const yearById = useMemo(
    () => new Map(academicYears.map((academicYear) => [academicYear.id, academicYear])),
    [academicYears],
  );

  const currentClass = student ? classById.get(student.classId) : null;
  const currentAcademicYear = currentClass ? yearById.get(currentClass.academicYearId) : null;
  const studentMetadata = useMemo(
    () => parseStudentMetadata(student?.parentHighestQualification),
    [student?.parentHighestQualification],
  );

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId || !student || activeTab !== 'academic' || academicState.loaded) return;
    let isMounted = true;

    (async () => {
      setAcademicState((current) => ({ ...current, loading: true }));

      try {
        const academicYearId =
          currentClass?.academicYearId ??
          academicYears.find((year) => year.isActive)?.id ??
          academicYears[0]?.id;

        if (!academicYearId) {
          if (isMounted) {
            setAcademicState({
              loading: false,
              loaded: true,
              records: [],
              subjects: classSubjects.filter((subject) => subject.classId === student.classId),
            });
          }
          return;
        }

        const response =
          student.status.toLowerCase() === 'transferred' || student.status.toLowerCase() === 'passout'
            ? await getStudentExitRecords(
                branchId,
                student.exitAcademicYear?.id ?? academicYearId,
                student.status.toLowerCase() === 'transferred' ? 'transferred' : 'passout',
              )
            : await getStudentPromotionWorkspace(branchId, academicYearId);

        if (!isMounted) return;

        const records = response.studentAcademicRecords
          .filter((record) => record.student.id === student.id)
          .map((record) => ({
            id: record.id,
            actionDate: record.actionDate,
            status: record.status,
            action: record.action,
            notes: record.notes,
            schoolClass: record.class ?? null,
            previousClass: record.previousClass ?? null,
          }));

        setAcademicState({
          loading: false,
          loaded: true,
          records,
          subjects: classSubjects.filter((subject) => subject.classId === student.classId),
        });
      } catch {
        if (!isMounted) return;
        setAcademicState({
          loading: false,
          loaded: true,
          records: [],
          subjects: classSubjects.filter((subject) => subject.classId === student.classId),
        });
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [
    academicState.loaded,
    academicYears,
    activeTab,
    classSubjects,
    currentClass?.academicYearId,
    student,
    user?.branchId,
  ]);

  useEffect(() => {
    const branchId = user?.branchId;
    if (!branchId || !student || activeTab !== 'fees' || feeState.loaded) return;
    let isMounted = true;

    (async () => {
      setFeeState((current) => ({ ...current, loading: true }));
      try {
        const workspace = await getFeeManagementWorkspace(branchId, 500);
        if (!isMounted) return;
        setFeeState({
          loading: false,
          loaded: true,
          workspace,
        });
      } catch {
        if (!isMounted) return;
        setFeeState({
          loading: false,
          loaded: true,
          workspace: null,
        });
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [activeTab, feeState.loaded, student, user?.branchId]);

  useEffect(() => {
    if (!student || activeTab !== 'attendance' || attendanceState.loaded) return;
    let isMounted = true;

    (async () => {
      setAttendanceState((current) => ({ ...current, loading: true }));
      try {
        const dates = getLastNDates(7);
        const responses = await Promise.all(
          dates.map((date) =>
            getClassAttendanceByDate(student.classId, date).catch(() => ({ attendance: [] })),
          ),
        );
        if (!isMounted) return;
        const records = responses
          .flatMap((response, index) =>
            response.attendance
              .filter((entry) => entry.studentId === student.id)
              .map((entry) => ({ date: dates[index], status: entry.status })),
          )
          .sort((left, right) => right.date.localeCompare(left.date));

        setAttendanceState({
          loading: false,
          loaded: true,
          records,
        });
      } catch {
        if (!isMounted) return;
        setAttendanceState({
          loading: false,
          loaded: true,
          records: [],
        });
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [activeTab, attendanceState.loaded, student]);

  const feeAssignments = useMemo(
    () =>
      (feeState.workspace?.studentFeeAssignments ?? []).filter(
        (assignment) => assignment.studentId === student?.id,
      ),
    [feeState.workspace, student?.id],
  );
  const nonAcademicAssignments = useMemo(
    () =>
      (feeState.workspace?.nonAcademicFeeAssignments ?? []).filter(
        (assignment) => assignment.studentId === student?.id,
      ),
    [feeState.workspace, student?.id],
  );
  const feePayments = useMemo(
    () =>
      (feeState.workspace?.feePayments ?? []).filter((payment) => payment.studentId === student?.id),
    [feeState.workspace, student?.id],
  );
  const feeReminders = useMemo(
    () =>
      (feeState.workspace?.feeReminders ?? []).filter((reminder) => reminder.studentId === student?.id),
    [feeState.workspace, student?.id],
  );
  const feeDiscounts = useMemo(
    () =>
      (feeState.workspace?.feeDiscounts ?? []).filter((discount) => discount.studentId === student?.id),
    [feeState.workspace, student?.id],
  );

  const totalAssigned =
    feeAssignments.reduce((sum, assignment) => sum + assignment.totalAmount, 0) +
    nonAcademicAssignments.reduce((sum, assignment) => sum + assignment.totalAmount, 0);
  const totalDiscounts = feeDiscounts.reduce((sum, discount) => sum + discount.value, 0);
  const totalPaid = feePayments.reduce((sum, payment) => sum + payment.amountPaid, 0);
  const balance = Math.max(totalAssigned - totalDiscounts - totalPaid, 0);

  const attendancePresent = attendanceState.records.filter((record) => record.status.toLowerCase() === 'present').length;
  const attendanceAbsent = attendanceState.records.filter((record) => record.status.toLowerCase() === 'absent').length;

  async function refreshStudent() {
    const branchId = user?.branchId;
    if (!branchId) return;
    const response = await getBranchStudents(branchId, undefined, 1200);
    setStudents(response.students);
  }

  async function submitTransfer() {
    if (!student || !user?.branchId || !user.organizationId || !user.id) return;
    const academicYearId = currentClass?.academicYearId;
    if (!academicYearId) {
      setError('This student is missing academic year mapping.');
      return;
    }
    if (!transferReason.trim()) {
      setError('Add a short transfer reason.');
      return;
    }

    setTransferSaving(true);
    setError('');
    try {
      await transferStudent({
        organizationId: user.organizationId,
        branchId: user.branchId,
        studentId: student.id,
        sourceClassId: student.classId,
        academicYearId,
        actionDate: transferDate,
        createdBy: user.id,
        notes: transferReason.trim(),
      });
      notifySetupChanged();
      await refreshStudent();
      setTransferOpen(false);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Transfer could not be completed.');
    } finally {
      setTransferSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Students"
          title="Loading student profile"
          description="Pulling the student directory, class placement, and workspace details from Firebase Data Connect."
        />
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <StudentCard className="h-[480px] animate-pulse bg-[var(--vn-surface-muted)]" />
          <StudentCard className="h-[480px] animate-pulse bg-[var(--vn-surface-muted)]" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="grid gap-6">
        <StudentPageHero
          eyebrow="Students"
          title="Student profile"
          description="The selected student could not be found in the current branch directory."
          actions={<StudentButton tone="ghost" onClick={() => navigate('/students')}><ArrowLeft className="h-4 w-4" />Back to students</StudentButton>}
        />
        <StudentEmptyState
          title="Choose a student from the directory first"
          description="This profile route expects a student selection from the management table. Head back to the list to continue."
          action={<StudentButton onClick={() => navigate('/students')}>Open student directory</StudentButton>}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <StudentPageHero
        eyebrow="Students"
        title="Student profile"
        description="A cleaner profile gives you the essentials first, with academic, fees, and attendance details ready when you need them."
        actions={
          <>
            <StudentButton tone="ghost" onClick={() => navigate('/students')}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </StudentButton>
            {false && (
              <>
                <StudentButton tone="secondary" onClick={() => setTransferOpen(true)}>
                  <MoveRight className="h-4 w-4" />
                  Transfer
                </StudentButton>
                <StudentButton
                  tone="secondary"
                  onClick={() =>
                    navigate('/students/promotion', {
                      state: { preselectedStudentId: student?.id ?? '', sourceClassId: student?.classId ?? '' },
                    })
                  }
                >
                  <ArrowUpRight className="h-4 w-4" />
                  Promote
                </StudentButton>
              </>
            )}
          </>
        }
      />

      {error ? (
        <div className="rounded-2xl border border-[rgba(220,38,38,0.16)] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--vn-color-error-600)]">
          {error}
        </div>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="grid content-start gap-4">
          <StudentCard className="overflow-hidden">
            <div className="bg-[linear-gradient(135deg,rgba(37,99,235,0.98),rgba(79,70,229,0.95))] px-6 py-6 text-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/16 text-xl font-semibold">
                {getInitials(student.name)}
              </div>
              <div className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{student.name}</div>
              <div className="mt-2 text-sm text-white/78">{formatClassLabel(student.class)}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <StudentBadge tone="neutral">{student.admissionNumber || 'Admission pending'}</StudentBadge>
                <StudentBadge tone={getStatusTone(student.status)}>{student.status}</StudentBadge>
              </div>
            </div>
            <div className="grid gap-3 px-6 py-5">
              <div className="flex items-center gap-3 text-sm text-[var(--vn-text-default)]">
                <CalendarDays className="h-4 w-4 text-[var(--vn-text-muted)]" />
                <span>{formatDate(student.dob)}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--vn-text-default)]">
                <Phone className="h-4 w-4 text-[var(--vn-text-muted)]" />
                <span>{student.parentPhone || student.parent?.phone || 'Phone not available'}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--vn-text-default)]">
                <Mail className="h-4 w-4 text-[var(--vn-text-muted)]" />
                <span>{student.parentEmail || student.parent?.email || 'Email not available'}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--vn-text-default)]">
                <GraduationCap className="h-4 w-4 text-[var(--vn-text-muted)]" />
                <span>{currentAcademicYear?.name || 'Academic year not mapped'}</span>
              </div>
            </div>
          </StudentCard>

          <StudentCard className="p-5">
            <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Quick actions</div>
            <div className="mt-4 grid gap-3">
              <StudentButton tone="ghost" onClick={() => navigate(`/students/add?studentId=${student.id}`)}>
                <SquarePen className="h-4 w-4" />
                Edit details
              </StudentButton>
              {false && (
                <>
                  <StudentButton tone="secondary" onClick={() => setTransferOpen(true)}>
                    <MoveRight className="h-4 w-4" />
                    Transfer student
                  </StudentButton>
                  <StudentButton
                    tone="secondary"
                    onClick={() =>
                      navigate('/students/promotion', {
                        state: { preselectedStudentId: student?.id ?? '', sourceClassId: student?.classId ?? '' },
                      })
                    }
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Open promotion flow
                  </StudentButton>
                </>
              )}
            </div>
          </StudentCard>
        </div>

        <div className="grid content-start gap-6">
          <StudentTabs
            value={activeTab}
            onChange={setActiveTab}
            tabs={[
              { value: 'overview', label: 'Overview' },
              { value: 'academic', label: 'Academic' },
              { value: 'fees', label: 'Fees' },
              { value: 'attendance', label: 'Attendance' },
            ]}
          />

          {activeTab === 'overview' ? (
            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StudentMetricCard label="Status" value={student.status} hint="Live student record state" tone="accent" />
                <StudentMetricCard label="Class" value={student.class ? `Grade ${student.class.grade}` : '—'} hint={student.class ? `Section ${student.class.section}` : 'No class'} />
                <StudentMetricCard label="Academic year" value={currentAcademicYear?.name || '—'} hint="Current mapped year" />
                <StudentMetricCard label="Contact health" value={student.parentPhone || student.parent?.phone ? 'Ready' : 'Missing'} hint="Parent phone available" tone={student.parentPhone || student.parent?.phone ? 'success' : 'default'} />
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <StudentCard>
                  <StudentCardHeader title="Student details" description="Core identity and admission information." />
                  <div className="grid gap-3 px-5 py-5 md:grid-cols-2 lg:px-6">
                    <DataPoint label="Student name" value={student.name} />
                    <DataPoint label="Admission number" value={student.admissionNumber || ''} />
                    <DataPoint label="DOB" value={formatDate(student.dob)} />
                    <DataPoint label="Gender" value={student.gender || ''} />
                    <DataPoint label="Category" value={student.category || studentMetadata.category} />
                    <DataPoint label="Aadhaar" value={student.aadhaarNumber || ''} />
                    <DataPoint label="Religion" value={student.religion || studentMetadata.religion} />
                    <DataPoint label="Transfer certificate" value={student.transferCertificateId || ''} />
                    <DataPoint label="Previous school" value={student.previousSchool || ''} />
                  </div>
                </StudentCard>

                <StudentCard>
                  <StudentCardHeader title="Family & contact" description="Who to reach and how the record is currently wired." />
                  <div className="grid gap-3 px-5 py-5 md:grid-cols-2 lg:px-6">
                    <DataPoint label="Father" value={student.fatherName || ''} />
                    <DataPoint label="Mother" value={student.motherName || ''} />
                    <DataPoint label="Father phone" value={studentMetadata.fatherPhone} />
                    <DataPoint label="Mother phone" value={studentMetadata.motherPhone} />
                    <DataPoint label="Emergency phone" value={studentMetadata.emergencyContactPhone || studentMetadata.fatherPhone || student.parentPhone || ''} />
                    <DataPoint label="Mother email" value={studentMetadata.motherEmail} />
                    <DataPoint label="Primary school contact" value={student.parentPhone || student.parent?.phone || ''} />
                    <DataPoint label="Parent email" value={student.parentEmail || student.parent?.email || ''} />
                    <DataPoint label="Linked parent" value={student.parent?.name || ''} />
                    <DataPoint label="Qualification" value={studentMetadata.qualification} />
                  </div>
                </StudentCard>
              </div>
            </div>
          ) : null}

          {activeTab === 'academic' ? (
            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StudentMetricCard label="Current placement" value={student.class ? `Grade ${student.class.grade}` : '—'} hint={student.class ? `Section ${student.class.section}` : 'No section'} tone="accent" />
                <StudentMetricCard label="Academic year" value={currentAcademicYear?.name || '—'} hint="Mapped from class assignment" />
                <StudentMetricCard label="Subjects" value={String(academicState.subjects.length)} hint="Configured for this class" />
              </div>

              {academicState.loading ? (
                <StudentCard className="p-6">
                  <div className="grid gap-3">
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  </div>
                </StudentCard>
              ) : (
                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                  <StudentCard>
                    <StudentCardHeader title="Academic timeline" description="Promotion, transition, and class movement history." />
                    <div className="grid gap-3 px-5 py-5 lg:px-6">
                      {academicState.records.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-5 text-sm text-[var(--vn-text-muted)]">
                          No promotion or exit events have been recorded for this student yet.
                        </div>
                      ) : (
                        academicState.records.map((record) => (
                          <div key={record.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="text-sm font-semibold text-[var(--vn-text-strong)]">
                                {record.action || record.status}
                              </div>
                              <StudentBadge tone={getStatusTone(record.status)}>{record.status}</StudentBadge>
                            </div>
                            <div className="mt-2 text-sm text-[var(--vn-text-muted)]">
                              {formatDate(record.actionDate)}
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2 text-sm text-[var(--vn-text-default)]">
                              {record.previousClass ? <span>From {formatClassLabel(record.previousClass)}</span> : null}
                              {record.schoolClass ? <span>To {formatClassLabel(record.schoolClass)}</span> : null}
                            </div>
                            {record.notes ? <div className="mt-3 text-sm text-[var(--vn-text-muted)]">{record.notes}</div> : null}
                          </div>
                        ))
                      )}
                    </div>
                  </StudentCard>

                  <StudentCard>
                    <StudentCardHeader title="Class subjects" description="Current subject map for the assigned class." />
                    <div className="grid gap-3 px-5 py-5 lg:px-6">
                      {academicState.subjects.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-5 text-sm text-[var(--vn-text-muted)]">
                          No class subjects have been assigned yet.
                        </div>
                      ) : (
                        academicState.subjects.map((subject) => (
                          <div key={subject.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-3">
                            <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{subject.subjectName}</div>
                            <StudentBadge>{subject.teacher?.name || 'Teacher pending'}</StudentBadge>
                          </div>
                        ))
                      )}
                    </div>
                  </StudentCard>
                </div>
              )}
            </div>
          ) : null}

          {activeTab === 'fees' ? (
            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StudentMetricCard label="Assigned" value={`₹${totalAssigned.toLocaleString('en-IN')}`} hint="Academic and non-academic items" tone="accent" />
                <StudentMetricCard label="Discounts" value={`₹${totalDiscounts.toLocaleString('en-IN')}`} hint="Approved concessions" />
                <StudentMetricCard label="Paid" value={`₹${totalPaid.toLocaleString('en-IN')}`} hint="Recorded payments" tone="success" />
                <StudentMetricCard label="Balance" value={`₹${balance.toLocaleString('en-IN')}`} hint="Outstanding after concessions" />
              </div>

              {feeState.loading ? (
                <StudentCard className="p-6">
                  <div className="grid gap-3">
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  </div>
                </StudentCard>
              ) : (
                <div className="grid gap-6 xl:grid-cols-2">
                  <StudentCard>
                    <StudentCardHeader title="Fee assignments" description="What has been assigned to the student so far." />
                    <div className="grid gap-3 px-5 py-5 lg:px-6">
                      {[...feeAssignments, ...nonAcademicAssignments].length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-5 text-sm text-[var(--vn-text-muted)]">
                          No fee assignments are attached to this student yet.
                        </div>
                      ) : (
                        <>
                          {feeAssignments.map((assignment) => (
                            <div key={assignment.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{assignment.feeStructure.name}</div>
                                <div className="text-sm font-semibold text-[var(--vn-text-default)]">₹{assignment.totalAmount.toLocaleString('en-IN')}</div>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">Assigned {formatDate(assignment.assignedDate)}</div>
                            </div>
                          ))}
                          {nonAcademicAssignments.map((assignment) => (
                            <div key={assignment.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{assignment.nonAcademicFeeItem.title}</div>
                                <div className="text-sm font-semibold text-[var(--vn-text-default)]">₹{assignment.totalAmount.toLocaleString('en-IN')}</div>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">
                                {assignment.nonAcademicFeeItem.category} · Due {formatDate(assignment.nonAcademicFeeItem.dueDate)}
                              </div>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  </StudentCard>

                  <StudentCard>
                    <StudentCardHeader title="Payments & reminders" description="Money in, and nudges already sent to the family." />
                    <div className="grid gap-4 px-5 py-5 lg:px-6">
                      <div className="grid gap-3">
                        <div className="flex items-center gap-3 text-sm font-semibold text-[var(--vn-text-strong)]">
                          <CircleDollarSign className="h-4 w-4 text-[var(--vn-color-success-600)]" />
                          Payments
                        </div>
                        {feePayments.length === 0 ? (
                          <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-4 text-sm text-[var(--vn-text-muted)]">
                            No payments recorded yet.
                          </div>
                        ) : (
                          feePayments.map((payment) => (
                            <div key={payment.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">₹{payment.amountPaid.toLocaleString('en-IN')}</div>
                                <StudentBadge>{payment.paymentMode}</StudentBadge>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">{formatDate(payment.paymentDate)}</div>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="grid gap-3">
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">Fee reminders</div>
                        {feeReminders.length === 0 ? (
                          <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-4 text-sm text-[var(--vn-text-muted)]">
                            No reminders have been sent yet.
                          </div>
                        ) : (
                          feeReminders.map((reminder) => (
                            <div key={reminder.id} className="rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-medium text-[var(--vn-text-default)]">{reminder.message}</div>
                                <StudentBadge tone={getStatusTone(reminder.status)}>{reminder.status}</StudentBadge>
                              </div>
                              <div className="mt-2 text-sm text-[var(--vn-text-muted)]">{formatDate(reminder.sentAt)}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </StudentCard>
                </div>
              )}
            </div>
          ) : null}

          {activeTab === 'attendance' ? (
            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-3">
                <StudentMetricCard label="Present" value={String(attendancePresent)} hint="Last 7 captured days" tone="success" />
                <StudentMetricCard label="Absent" value={String(attendanceAbsent)} hint="Last 7 captured days" />
                <StudentMetricCard label="Records" value={String(attendanceState.records.length)} hint="Entries available for this class" tone="accent" />
              </div>

              {attendanceState.loading ? (
                <StudentCard className="p-6">
                  <div className="grid gap-3">
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                    <div className="h-14 animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]" />
                  </div>
                </StudentCard>
              ) : (
                <StudentCard>
                  <StudentCardHeader title="Recent attendance" description="Pulled on demand from class attendance records for a lightweight profile page." />
                  <div className="grid gap-3 px-5 py-5 lg:px-6">
                    {attendanceState.records.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.2)] px-4 py-5 text-sm text-[var(--vn-text-muted)]">
                        No attendance records were found for the last seven days.
                      </div>
                    ) : (
                      attendanceState.records.map((record) => (
                        <div key={`${record.date}-${record.status}`} className="flex items-center justify-between gap-3 rounded-2xl border border-[rgba(226,232,240,0.9)] px-4 py-4">
                          <div className="text-sm font-medium text-[var(--vn-text-default)]">{formatDate(record.date)}</div>
                          <StudentBadge tone={getStatusTone(record.status)}>{record.status}</StudentBadge>
                        </div>
                      ))
                    )}
                  </div>
                </StudentCard>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <StudentModal
        open={transferOpen}
        title="Transfer student"
        description="A focused modal keeps transfer actions simple: date, reason, confirm."
        onClose={() => !transferSaving && setTransferOpen(false)}
      >
        <div className="grid gap-5">
          <StudentCard className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-sm font-semibold text-[var(--vn-color-primary-700)]">
                {getInitials(student.name)}
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                <div className="mt-1 text-sm text-[var(--vn-text-muted)]">{formatClassLabel(student.class)}</div>
              </div>
            </div>
          </StudentCard>

          <div className="grid gap-4 md:grid-cols-2">
            <StudentField label="Date">
              <StudentInput type="date" value={transferDate} onChange={(event) => setTransferDate(event.target.value)} />
            </StudentField>
            <StudentField label="Parent contact">
              <StudentInput disabled value={student.parentPhone || student.parent?.phone || 'Not available'} />
            </StudentField>
          </div>

          <StudentField label="Reason" required>
            <StudentTextarea
              value={transferReason}
              onChange={(event) => setTransferReason(event.target.value)}
              placeholder="Example: Family relocation, board change, or admission cancellation."
            />
          </StudentField>

          <div className="flex flex-wrap justify-end gap-3">
            <StudentButton tone="ghost" disabled={transferSaving} onClick={() => setTransferOpen(false)}>
              Cancel
            </StudentButton>
            <StudentButton tone="danger" loading={transferSaving} disabled={transferSaving} onClick={submitTransfer}>
              Confirm transfer
            </StudentButton>
          </div>
        </div>
      </StudentModal>
    </div>
  );
}
