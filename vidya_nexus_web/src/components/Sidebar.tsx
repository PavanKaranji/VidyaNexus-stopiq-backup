import type { ElementType } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Users,
  Briefcase,
  DollarSign,
  Calendar,
  BarChart,
  X,
  CalendarDays,
  TrendingUp,
  FileText,
  Shield,
  LogOut,
  LayoutDashboard,
  PackageSearch,
} from 'lucide-react';
import { Role } from '../auth/roles';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: Role;
  canManageFaculty: boolean;
  canViewReports: boolean;
  canGrade: boolean;
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

interface NavItem {
  icon: ElementType;
  label: string;
  path: string;
  visible: boolean;
  addPath?: string;
}

export default function Sidebar({
  isOpen,
  onClose,
  userRole,
  canManageFaculty,
  canViewReports,
  canGrade,
  onNavigate,
  onLogout,
}: SidebarProps) {
  const location = useLocation();
  const roleLabel = userRole.replace(/([A-Z])/g, ' $1').trim();

  const navItems: NavItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', visible: true },
    {
      icon: Users,
      label: 'Students',
      path: '/students',
      addPath: canManageFaculty ? '/students/add' : undefined,
      visible: true,
    },
    {
      icon: TrendingUp,
      label: 'Promotions',
      path: '/students/promotion',
      visible: canGrade || canManageFaculty,
    },
    {
      icon: Briefcase,
      label: 'Staff',
      path: '/staff',
      addPath: canManageFaculty ? '/staff/add' : undefined,
      visible: true,
    },
    {
      icon: DollarSign,
      label: 'Fees',
      path: '/fees/config',
      visible: canManageFaculty,
    },
    {
      icon: FileText,
      label: 'Invoices',
      path: '/invoices',
      visible: canViewReports || canManageFaculty,
    },
    {
      icon: PackageSearch,
      label: 'Assets',
      path: '/assets',
      visible: ['admin', 'principal', 'accountant', 'librarian', 'lab_instructor'].includes(userRole),
    },
    { icon: Calendar, label: 'Timetable', path: '/timetable', visible: ['admin', 'principal', 'teacher'].includes(userRole) },
    { icon: CalendarDays, label: 'Holidays', path: '/holidays', visible: ['admin', 'principal'].includes(userRole) },
    { icon: BarChart, label: 'Academic Year', path: '/academic-year', visible: ['admin', 'principal'].includes(userRole) },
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
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 lg:w-[20%] lg:min-w-[250px] xl:max-w-sm bg-[var(--color-surface)] shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h1 className="font-samarkan text-2xl text-blue-600 tracking-wide" style={{ textShadow: '2px 2px 4px rgba(0, 123, 255, 0.2)' }}>
            Vidyanexus
          </h1>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.filter((item) => item.visible).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
            return (
              <div key={item.label}>
                <button
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                    ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
                {item.addPath && (
                  <button
                    onClick={() => handleNavigation(item.addPath!)}
                    className="w-full mt-1 ml-8 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    + Add New
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 space-y-2">
          {canManageFaculty && (
            <button
              onClick={() => handleNavigation('/staff/login-management')}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              <Shield className="w-5 h-5" />
              <span className="font-medium">Staff Login Management</span>
            </button>
          )}

          {onLogout && (
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          )}

          <div className="text-xs text-gray-500 text-center pt-2">
            <p className="font-medium text-gray-600">Role: {roleLabel}</p>
            <p className="mt-1">© 2025 Vidyanexus</p>
            <p className="mt-1">Version 1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}
