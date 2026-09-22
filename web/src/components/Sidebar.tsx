import { useEffect, useState, type ElementType } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Users,
  Briefcase,
  IndianRupee,
  BarChart,
  X,
  CalendarDays,
  TrendingUp,
  Shield,
  LogOut,
  LayoutDashboard,
  ListChecks,
  BookOpen,
  Bell,
  Megaphone,
} from 'lucide-react';
import { OPERATIONAL_ROLES, ROLE_LABELS, SCHOOL_CALENDAR_ROLES, type Role } from '../auth/roles';
import { useAuthContext } from '../auth/AuthProvider';
import { getSchoolSetupProgress } from '../services/schoolApi';
import { isSetupComplete } from '../services/setupProgress';
import { SETUP_REFRESH_EVENT } from '../hooks/useSetupRefresh';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: Role;
  canGrade: boolean;
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

interface NavItem {
  icon: ElementType;
  label: string;
  path: string;
  visible: boolean;
}

export default function Sidebar({
  isOpen,
  onClose,
  userRole,
  canGrade,
  onNavigate,
  onLogout,
}: SidebarProps) {
  const location = useLocation();
  const { user } = useAuthContext();
  const [setupComplete, setSetupComplete] = useState(false);
  const roleLabel = ROLE_LABELS[userRole];

  useEffect(() => {
    let cancelled = false;
    const setupRoles = new Set<Role>(['platform_admin', 'administrator', 'principal', 'accountant']);

    const refreshSetupState = async () => {
      if (!user?.branchId || !setupRoles.has(userRole)) {
        if (!cancelled) setSetupComplete(false);
        return;
      }

      try {
        const setupProgress = await getSchoolSetupProgress(user.branchId);
        if (!cancelled) setSetupComplete(isSetupComplete(setupProgress, userRole));
      } catch (error) {
        console.error('Could not load setup completion state for sidebar:', error);
        if (!cancelled) setSetupComplete(false);
      }
    };

    refreshSetupState();
    window.addEventListener(SETUP_REFRESH_EVENT, refreshSetupState);
    window.addEventListener('focus', refreshSetupState);

    return () => {
      cancelled = true;
      window.removeEventListener(SETUP_REFRESH_EVENT, refreshSetupState);
      window.removeEventListener('focus', refreshSetupState);
    };
  }, [user?.branchId, userRole]);

  const navItems: NavItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', visible: true },
    { icon: ListChecks, label: 'Attendance', path: '/attendance', visible: ['principal', 'administrator'].includes(userRole) },
    {
      icon: ListChecks,
      label: 'School Setup',
      path: '/setup',
      visible: OPERATIONAL_ROLES.includes(userRole) && (userRole === 'principal' || !setupComplete),
    },
    {
      icon: BarChart,
      label: 'Academic Year',
      path: '/academic-year',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: CalendarDays,
      label: 'Classes',
      path: '/classes',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: BookOpen,
      label: 'Syllabus',
      path: '/syllabus',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: Users,
      label: 'Students',
      path: '/students',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: TrendingUp,
      label: 'Promotions',
      path: '/students/promotion',
      visible: canGrade || OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: Briefcase,
      label: 'Staff',
      path: '/staff',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: Shield,
      label: 'Class Teachers',
      path: '/class-teachers',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: CalendarDays,
      label: 'School Calendar',
      path: '/school-calendar',
      visible: SCHOOL_CALENDAR_ROLES.includes(userRole),
    },
    {
      icon: Megaphone,
      label: 'Notice Board',
      path: '/notice-board',
      visible: ['platform_admin', 'administrator', 'principal'].includes(userRole),
    },
    {
      icon: CalendarDays,
      label: 'Exam Schedule',
      path: '/exam-schedule',
      visible: OPERATIONAL_ROLES.includes(userRole),
    },
    {
      icon: IndianRupee,
      label: 'Fees',
      path: '/fees/config',
      visible: ['administrator', 'principal', 'accountant'].includes(userRole),
    },
    {
      icon: Bell,
      label: 'Fee Reminders',
      path: '/fee-reminders',
      visible: ['administrator', 'principal', 'accountant'].includes(userRole),
    },
    {
      icon: ListChecks,
      label: 'Leave',
      path: '/leave',
      visible: ['administrator', 'principal'].includes(userRole),
    },
    { icon: CalendarDays, label: 'Timetable', path: '/timetable', visible: ['administrator', 'principal', 'accountant'].includes(userRole) },
    { icon: CalendarDays, label: 'Bulk Upload', path: '/bulk-upload', visible: ['administrator', 'principal', 'accountant'].includes(userRole) },
    { icon: CalendarDays, label: 'Calendar Setup', path: '/holidays', visible: ['administrator', 'principal', 'accountant'].includes(userRole) },
  ];

  const handleNavigation = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col
          bg-white border-r border-[var(--vn-border-subtle)]
          shadow-[var(--vn-shadow-sidebar)]
          transform transition-transform duration-300 ease-in-out lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* ── Brand Header ── */}
        <div className="flex h-[72px] items-center justify-between border-b border-[var(--vn-border-subtle)] px-6">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold"
              style={{ background: 'var(--vn-gradient-primary)' }}
            >
              VN
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--vn-text-strong)]">VidyaNexus</p>
              <p className="text-[11px] font-medium text-[var(--vn-text-muted)]">{roleLabel}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-[var(--vn-surface-muted)] transition-colors"
          >
            <X className="w-5 h-5 text-[var(--vn-text-muted)]" />
          </button>
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {(() => {
            const activeItemPath = navItems
              .filter((i) => i.visible && (location.pathname === i.path || location.pathname.startsWith(`${i.path}/`)))
              .reduce((longest, current) => (current.path.length > (longest?.path?.length || 0) ? current : longest), { path: '' })
              .path;

            return navItems.filter((item) => item.visible).map((item) => {
              const Icon = item.icon;
              const isActive = item.path === activeItemPath;
              return (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                  transition-all duration-200 group text-left relative
                  ${isActive
                    ? 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)] font-semibold'
                    : 'text-[var(--vn-text-muted)] hover:bg-[var(--vn-surface-muted)] hover:text-[var(--vn-text-strong)]'
                  }
                `}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-[var(--vn-color-primary-700)]" />
                )}
                <Icon className={`w-[18px] h-[18px] flex-shrink-0 ${isActive ? 'text-[var(--vn-color-primary-700)]' : 'text-[var(--vn-text-subtle)] group-hover:text-[var(--vn-text-muted)]'}`} />
                <span className="text-[13px]">{item.label}</span>
              </button>
            );
          });
        })()}
        </nav>

        {/* ── Logout ── */}
        {onLogout && (
          <div className="border-t border-[var(--vn-border-subtle)] p-3">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-[var(--vn-color-error-500)] hover:bg-[var(--vn-color-error-50)] rounded-xl transition-all duration-200"
            >
              <LogOut className="w-[18px] h-[18px]" />
              <span className="text-[13px] font-medium">Logout</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
