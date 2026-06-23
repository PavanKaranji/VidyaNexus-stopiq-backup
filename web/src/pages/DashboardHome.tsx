import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getPrincipalSetup,
  getPlatformAdminOrganizations,
  getBranchStudents,
  getSchoolSetupProgress,
  type AcademicYearRecord,
  type ClassRecord,
  type FeeConfigRecord,
  type HolidayRecord,
  type EventRecord,
  type OrganizationRecord,
  type StudentRecord,
  type SetupProgressData,
} from '../services/dataconnect';
import { computeSetupProgress } from '../services/setupProgress';
import { SETUP_REFRESH_EVENT } from '../hooks/useSetupRefresh';
import {
  Users,
  GraduationCap,
  Calendar,
  IndianRupee,
  Building2,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  UserPlus,
  UserCog,
  Clock,
  CalendarPlus,
} from 'lucide-react';

type CalendarStreamItem = {
  id: string;
  title: string;
  date: string;
  accent: string;
  background: string;
  kind: 'Event' | 'Holiday';
};

function buildUpcomingCalendar(events: EventRecord[], holidays: HolidayRecord[]) {
  const today = new Date(new Date().toISOString().split('T')[0]);
  const items: CalendarStreamItem[] = [
    ...events.map((event) => ({
      id: `event-${event.id}`,
      title: event.title,
      date: event.eventDate,
      accent: '#1E3A8A',
      background: 'rgba(30, 58, 138, 0.06)',
      kind: 'Event' as const,
    })),
    ...holidays.map((holiday) => ({
      id: `holiday-${holiday.id}`,
      title: holiday.title,
      date: holiday.date,
      accent: '#3B5BDB',
      background: 'rgba(59, 91, 219, 0.06)',
      kind: 'Holiday' as const,
    })),
  ];

  return items
    .filter((item) => new Date(item.date) >= today)
    .sort((left, right) => new Date(left.date).getTime() - new Date(right.date).getTime());
}

/* ── Stat Card Component ── */
function DashboardStatCard({
  icon: Icon,
  label,
  value,
  subtitle,
  gradient,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subtitle?: string;
  gradient: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ background: gradient }}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
            {label}
          </span>
          <div className="p-2 rounded-xl bg-white/15">
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>
        <p className="text-3xl font-bold text-white">{value}</p>
        {subtitle && (
          <p className="text-sm text-white/65 mt-1">{subtitle}</p>
        )}
      </div>
      {/* Decorative circle */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300" />
    </button>
  );
}

/* ── Section Card ── */
function SectionCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; onClick: () => void };
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[var(--vn-border-subtle)] shadow-[var(--vn-shadow-card)] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--vn-border-subtle)]">
        <div>
          <h3 className="text-base font-semibold text-[var(--vn-text-strong)]">{title}</h3>
          {subtitle && (
            <p className="text-xs text-[var(--vn-text-muted)] mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[var(--vn-color-primary-700)] bg-[var(--vn-color-primary-50)] hover:bg-[var(--vn-color-primary-100)] rounded-xl transition-colors"
          >
            {action.label}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

export default function DashboardHome() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [organizations, setOrganizations] = useState<OrganizationRecord[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [feeConfigs, setFeeConfigs] = useState<FeeConfigRecord[]>([]);
  const [holidays, setHolidays] = useState<HolidayRecord[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [setupProgress, setSetupProgress] = useState<SetupProgressData | null>(null);
  const userRole = user?.role;
  const branchId = user?.branchId;

  const loadData = useCallback(async (options?: { silent?: boolean }) => {
    if (!userRole) return;

    if (!options?.silent) {
      setLoading(true);
    }
    try {
      if (userRole === 'platform_admin') {
        const data = await getPlatformAdminOrganizations();
        setOrganizations(data.organizations);
      } else if (branchId) {
        const [setupData, studentData, setupProgressData] = await Promise.all([
          getPrincipalSetup(branchId),
          getBranchStudents(branchId, undefined, 1200),
          getSchoolSetupProgress(branchId),
        ]);
        setAcademicYears(setupData.academicYears);
        setClasses(setupData.classes);
        setFeeConfigs(setupData.feeConfigs);
        setHolidays(setupData.holidays);
        setEvents(setupData.events);
        setStudents(studentData.students);
        setSetupProgress(setupProgressData);
      }
      setErrorMessage('');
    } catch (err) {
      console.error('Dashboard load error:', err);
      const offline = typeof navigator !== 'undefined' && !navigator.onLine;
      setErrorMessage(
        offline
          ? 'No internet connection. Reconnect to load dashboard data.'
          : 'Could not load dashboard data right now. Please try again.',
      );
    } finally {
      if (!options?.silent) {
        setLoading(false);
      }
    }
  }, [branchId, userRole]);

  useEffect(() => {
    void loadData();
    const handleRefresh = () => void loadData({ silent: true });
    const handleFocus = () => void loadData({ silent: true });
    const handleOnline = () => void loadData({ silent: true });
    const handleOffline = () => {
      setErrorMessage('No internet connection. Reconnect to load dashboard data.');
    };
    window.addEventListener(SETUP_REFRESH_EVENT, handleRefresh);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener(SETUP_REFRESH_EVENT, handleRefresh);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [loadData]);

  const setupSteps = useMemo(
    () => computeSetupProgress(setupProgress, user?.role),
    [setupProgress, user?.role]
  );
  const nextSetupStep = setupSteps.find((step) => !step.completed) ?? null;
  const activeYear = academicYears.find((year) => year.isActive) ?? academicYears[0];
  const totalFees = feeConfigs.reduce((sum, fee) => sum + (fee.isActive ? fee.amount : 0), 0);
  const upcomingCalendar = useMemo(() => buildUpcomingCalendar(events, holidays), [events, holidays]);

  const currentYearStudentsCount = useMemo(() => {
    if (!activeYear) return students.length;
    const activeClasses = new Set(classes.filter((c) => c.academicYearId === activeYear.id).map((c) => c.id));
    return students.filter((s) => activeClasses.has(s.classId)).length;
  }, [students, classes, activeYear]);

  const currentYearClassesCount = useMemo(() => {
    const scopedClasses = activeYear
      ? classes.filter((schoolClass) => schoolClass.academicYearId === activeYear.id)
      : classes;
    return new Set(scopedClasses.map((schoolClass) =>
      `${schoolClass.academicYearId}-${schoolClass.grade}-${schoolClass.section.toUpperCase()}`,
    )).size;
  }, [activeYear, classes]);

  /* ── Loading State ── */
  // LoadingOverlay is rendered inside each dashboard branch below

  if (!user) return null;

  /* ── Platform Admin Dashboard ── */
  if (user.role === 'platform_admin') {
    return (
      <div className="animate-fade-in space-y-6">
        <LoadingOverlay visible={loading} message="Loading dashboard…" hint="Fetching organization and branch data." />
        {errorMessage && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-semibold text-red-700">{errorMessage}</p>
          </div>
        )}
        {/* Greeting Banner */}
        <div
          className="rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #4F6DFF 100%)' }}
        >
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
          <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />
          <div className="relative">
            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Platform Admin</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold">
              Welcome back, {user.name}
            </h1>
            <p className="text-white/70 mt-1 text-sm lg:text-base">
              Manage all organizations from your central command center.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <DashboardStatCard
            icon={Building2}
            label="Organizations"
            value={organizations.length}
            gradient="linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 100%)"
          />
        </div>

        {/* Orgs List */}
        <SectionCard title="Organizations">
          {organizations.length === 0 ? (
            <p className="text-[var(--vn-text-muted)] text-sm">No organizations yet. Create one from the setup page.</p>
          ) : (
            <div className="space-y-2">
              {organizations.map((org) => (
                <div
                  key={org.id}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--vn-surface-muted)] border border-[var(--vn-border-subtle)] hover:border-[var(--vn-color-primary-200)] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)]">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-[var(--vn-text-strong)]">{org.name}</span>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    );
  }

  /* ── Administrator Dashboard ── */
  if (user.role === 'administrator') {
    const completedCount = setupSteps.filter((step) => step.completed).length;
    const percent = setupSteps.length > 0 ? Math.round((completedCount / setupSteps.length) * 100) : 0;
    const pendingTasks = setupSteps.filter((step) => !step.completed).slice(0, 4);

    return (
      <div className="animate-fade-in space-y-6">
        <LoadingOverlay visible={loading} message="Loading dashboard…" hint="Fetching school statistics and setup progress." />
        {errorMessage && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-semibold text-red-700">{errorMessage}</p>
          </div>
        )}
        {/* Greeting Banner */}
        <div
          className="rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 60%, #4F6DFF 100%)' }}
        >
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
          <div className="absolute right-16 bottom-4 w-16 h-16 rounded-full bg-white/5" />
          <div className="relative">
            <h1 className="text-2xl lg:text-3xl font-bold">Administrator Dashboard</h1>
            <p className="text-white/70 mt-1 text-sm lg:text-base">
              Daily operations view for {user.branchName}. Students, staff, timetable, and calendar stay front and center.
            </p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            icon={Users}
            label="Students"
            value={currentYearStudentsCount}
            gradient="linear-gradient(135deg, #1E3A8A, #3B5BDB)"
          />
          <DashboardStatCard
            icon={GraduationCap}
            label="Classes"
            value={currentYearClassesCount}
            gradient="linear-gradient(135deg, #0f766e, #14b8a6)"
          />
          <DashboardStatCard
            icon={CheckCircle2}
            label="Setup"
            value={`${percent}%`}
            gradient="linear-gradient(135deg, #D97706, #F59E0B)"
          />
          <DashboardStatCard
            icon={Calendar}
            label="Upcoming"
            value={upcomingCalendar.length}
            gradient="linear-gradient(135deg, #1E3A8A, #4F6DFF)"
          />
        </div>

        {/* Setup CTA */}
        {nextSetupStep && (
          <button
            onClick={() => navigate('/setup')}
            className="w-full flex items-center justify-between text-left rounded-2xl px-6 py-5 border border-[var(--vn-color-warning-500)]/30 bg-[var(--vn-color-warning-50)] hover:bg-[var(--vn-color-warning-100)] transition-colors"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[var(--vn-color-warning-500)] flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[var(--vn-text-strong)]">Complete setup to keep operations smooth</p>
                <p className="text-xs text-[var(--vn-text-muted)] mt-0.5">Next step: {nextSetupStep.label}</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--vn-color-warning-600)] flex-shrink-0" />
          </button>
        )}

        {/* Quick Actions + Pending Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5">
          <SectionCard
            title="Quick Actions"
            subtitle="Common operational tasks for the school office."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'Add Student', path: '/students/add', icon: UserPlus, color: 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)] border-[var(--vn-color-primary-100)]' },
                { label: 'Add Staff', path: '/staff/add', icon: UserCog, color: 'bg-sky-50 text-sky-700 border-sky-100' },
                { label: 'Upload Timetable', path: '/timetable', icon: Clock, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
                { label: 'Add Event', path: '/school-calendar', icon: CalendarPlus, color: 'bg-violet-50 text-violet-700 border-violet-100' },
              ].map((action) => {
                const ActionIcon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => navigate(action.path)}
                    className={`flex items-center gap-3 border rounded-xl px-4 py-3.5 text-left font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${action.color}`}
                  >
                    <ActionIcon className="w-5 h-5" />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Pending Tasks">
            {pendingTasks.length === 0 ? (
              <div className="flex items-center gap-2 text-[var(--vn-color-success-500)]">
                <CheckCircle2 className="w-5 h-5" />
                <p className="text-sm font-medium">Core setup is complete. Calendar and timetable operations are ready.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingTasks.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => navigate(step.path)}
                    className="w-full text-left border border-[var(--vn-border-subtle)] rounded-xl px-4 py-3 bg-[var(--vn-surface-muted)] hover:bg-[var(--vn-color-primary-50)] hover:border-[var(--vn-color-primary-200)] transition-all"
                  >
                    <p className="text-sm font-semibold text-[var(--vn-text-strong)]">{step.label}</p>
                    <p className="text-xs text-[var(--vn-text-muted)] mt-0.5">{step.help}</p>
                  </button>
                ))}
              </div>
            )}
          </SectionCard>
        </div>

        {/* Upcoming Calendar */}
        <SectionCard
          title="Upcoming Events"
          subtitle="School calendar items that will surface in the parent experience."
          action={{ label: 'Open Calendar', onClick: () => navigate('/school-calendar') }}
        >
          {upcomingCalendar.length === 0 ? (
            <p className="text-[var(--vn-text-muted)] text-sm">No upcoming events or holidays yet. Add your first calendar entry to activate parent visibility.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {upcomingCalendar.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl p-4 border border-[var(--vn-border-subtle)] bg-[var(--vn-surface-muted)] hover:border-[var(--vn-color-primary-200)] transition-colors"
                >
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2"
                    style={{
                      color: item.kind === 'Event' ? '#1E3A8A' : '#3B5BDB',
                      background: item.kind === 'Event' ? 'rgba(30,58,138,0.08)' : 'rgba(59,91,219,0.08)',
                    }}
                  >
                    {item.kind}
                  </span>
                  <p className="text-sm font-semibold text-[var(--vn-text-strong)]">{item.title}</p>
                  <p className="text-xs text-[var(--vn-text-muted)] mt-1">
                    {new Date(item.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    );
  }

  /* ── Default Role Dashboard (Principal / Teacher / etc.) ── */
  return (
    <div className="animate-fade-in space-y-6">
      <LoadingOverlay visible={loading} message="Loading dashboard…" hint="Fetching school statistics, calendar items, and setup progress." />
      {errorMessage && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
          <p className="text-sm font-semibold text-red-700">{errorMessage}</p>
        </div>
      )}
      {/* Greeting Banner */}
      <div
        className="rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 60%, #4F6DFF 100%)' }}
      >
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute right-20 bottom-2 w-20 h-20 rounded-full bg-white/5" />
        <div className="relative">
          <h1 className="text-2xl lg:text-3xl font-bold">Dashboard</h1>
          <p className="text-white/70 mt-1 text-sm lg:text-base">
            Welcome back, {user.name} — {user.branchName}
          </p>
        </div>
      </div>

      {/* Setup CTA */}
      {nextSetupStep && (user.role === 'principal' || user.role === 'accountant') && (
        <button
          onClick={() => navigate('/setup')}
          className="w-full flex items-center justify-between text-left rounded-2xl px-6 py-5 border border-[var(--vn-color-warning-500)]/30 bg-[var(--vn-color-warning-50)] hover:bg-[var(--vn-color-warning-100)] transition-colors"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[var(--vn-color-warning-500)] flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[var(--vn-text-strong)]">Complete Setup to Go Live</p>
              <p className="text-xs text-[var(--vn-text-muted)] mt-0.5">Next step: {nextSetupStep.label}</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[var(--vn-color-warning-600)] flex-shrink-0" />
        </button>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardStatCard
          icon={Users}
          label="Total Students"
          value={currentYearStudentsCount}
          gradient="linear-gradient(135deg, #1E3A8A, #3B5BDB)"
        />
        <DashboardStatCard
          icon={GraduationCap}
          label="Classes"
          value={currentYearClassesCount}
          gradient="linear-gradient(135deg, #1E3A8A, #4F6DFF)"
        />
        <DashboardStatCard
          icon={Calendar}
          label="Academic Year"
          value={activeYear?.name || '—'}
          gradient="linear-gradient(135deg, #0f766e, #14b8a6)"
        />
        {user.role !== 'teacher' && (
          <DashboardStatCard
            icon={IndianRupee}
            label="Fee Configs"
            value={feeConfigs.filter((fee) => fee.isActive).length}
            subtitle={`₹${totalFees.toLocaleString('en-IN')} total/yr`}
            gradient="linear-gradient(135deg, #D97706, #F59E0B)"
          />
        )}
      </div>

      {/* Events + Holidays */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SectionCard title="📅 Upcoming Events">
          {events.filter((event) => new Date(event.eventDate) >= new Date()).length === 0 ? (
            <p className="text-[var(--vn-text-muted)] text-sm">No upcoming events.</p>
          ) : (
            <div className="space-y-2">
              {events
                .filter((event) => new Date(event.eventDate) >= new Date())
                .slice(0, 5)
                .map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--vn-surface-muted)] border border-[var(--vn-border-subtle)] hover:border-[var(--vn-color-primary-200)] transition-colors"
                  >
                    <span className="text-sm text-[var(--vn-text-strong)]">{event.title}</span>
                    <span className="text-xs font-semibold text-[var(--vn-color-primary-700)]">
                      {new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title="🏖️ Holidays">
          {holidays.length === 0 ? (
            <p className="text-[var(--vn-text-muted)] text-sm">No holidays configured.</p>
          ) : (
            <div className="space-y-2">
              {holidays.slice(0, 5).map((holiday) => (
                <div
                  key={holiday.id}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--vn-surface-muted)] border border-[var(--vn-border-subtle)] hover:border-[var(--vn-color-primary-200)] transition-colors"
                >
                  <span className="text-sm text-[var(--vn-text-strong)]">{holiday.title}</span>
                  <span className="text-xs font-semibold text-[var(--vn-color-primary-600)]">
                    {new Date(holiday.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
