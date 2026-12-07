import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuthContext } from './auth/AuthProvider';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { FEE_ROLES, OPERATIONAL_ROLES, PLATFORM_ROLES, SCHOOL_APP_ROLES, SCHOOL_CALENDAR_ROLES, type Role } from './auth/roles';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import { GlobalToastHost } from './components/Toast';

const TransportAccess = lazy(() => import('./pages/TransportAccess'));
const DashboardHome = lazy(() => import('./pages/DashboardHome'));
const TimetableManagement = lazy(() => import('./pages/TimetableManagement'));
const HolidayManagement = lazy(() => import('./pages/HolidayManagement'));
const AddStudent = lazy(() => import('./pages/AddStudent'));
const AddStaff = lazy(() => import('./pages/AddStaff'));
const FeeStructureConfig = lazy(() => import('./pages/FeeStructureConfig'));
const AcademicYearConfig = lazy(() => import('./pages/AcademicYearConfig'));
const StudentPromotion = lazy(() => import('./pages/StudentPromotion'));
const InvoiceManagement = lazy(() => import('./pages/InvoiceManagement'));
const StaffLoginManagement = lazy(() => import('./pages/StaffLoginManagement'));
const StudentManagement = lazy(() => import('./pages/StudentManagement'));
const StudentProfile = lazy(() => import('./pages/StudentProfile'));
const StaffManagement = lazy(() => import('./pages/StaffManagement'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));
const AssetManagement = lazy(() => import('./pages/AssetManagement'));
const SetupDashboard = lazy(() => import('./pages/SetupDashboard'));
const ClassSectionSetup = lazy(() => import('./pages/ClassSectionSetup'));
const SubjectSetup = lazy(() => import('./pages/SubjectSetup'));
const SyllabusConfiguration = lazy(() => import('./pages/SyllabusConfiguration'));
const ClassTeacherAssignment = lazy(() => import('./pages/ClassTeacherAssignment'));
const LeaveManagement = lazy(() => import('./pages/LeaveManagement'));
const AttendanceConfig = lazy(() => import('./pages/AttendanceConfig'));
const WorkingCalendarConfig = lazy(() => import('./pages/WorkingCalendarConfig'));
const AttendanceManagement = lazy(() => import('./pages/AttendanceManagement'));
const SchoolCalendar = lazy(() => import('./pages/SchoolCalendar'));
const NoticeBoard = lazy(() => import('./pages/NoticeBoard'));
const ExamScheduleManagement = lazy(() => import('./pages/ExamScheduleManagement'));
const BulkUploadCenter = lazy(() => import('./pages/BulkUploadCenter'));
const PlatformConsole = lazy(() => import('./pages/PlatformConsole'));

const TIMETABLE_ROLES: Role[] = [
  'administrator',
  'principal',
  'accountant',
];

const LEAVE_ROLES: Role[] = [
  'administrator',
  'principal',
];

const NOTICE_BOARD_ROLES: Role[] = [
  'administrator',
  'principal',
];

const routeFallback = (
  <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#475569' }}>
    Loading Vidya Nexus...
  </div>
);

const lazyPage = (page: ReactNode) => (
  <Suspense fallback={routeFallback}>
    {page}
  </Suspense>
);

const withDashboard = (page: ReactNode, allowedRoles: Role[] = SCHOOL_APP_ROLES) => (
  <ProtectedRoute allowedRoles={allowedRoles}>
    <DashboardLayout>{lazyPage(page)}</DashboardLayout>
  </ProtectedRoute>
);

const withPlatform = (page: ReactNode) => (
  <ProtectedRoute allowedRoles={PLATFORM_ROLES}>
    {lazyPage(page)}
  </ProtectedRoute>
);

function RootRedirect() {
  const { user, isLoading } = useAuthContext();
  if (isLoading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={PLATFORM_ROLES.includes(user.role) ? '/platform' : '/dashboard'} replace />;
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/platform" element={withPlatform(<PlatformConsole />)} />
        {import.meta.env.VITE_STOPIQ_ACCESS_ENABLED === 'true' && <Route path="/transport-access" element={withDashboard(<TransportAccess />, ['administrator', 'principal'])} />}
        <Route path="/dashboard" element={withDashboard(<DashboardHome />)} />
        <Route path="/setup" element={withDashboard(<SetupDashboard />, OPERATIONAL_ROLES)} />
        <Route path="/classes" element={withDashboard(<ClassSectionSetup />, OPERATIONAL_ROLES)} />
        <Route path="/syllabus" element={withDashboard(<SyllabusConfiguration />, OPERATIONAL_ROLES)} />
        <Route path="/language-setup" element={<Navigate to="/syllabus" replace />} />
        <Route path="/subjects" element={withDashboard(<SubjectSetup />, OPERATIONAL_ROLES)} />
        <Route path="/class-teachers" element={withDashboard(<ClassTeacherAssignment />, OPERATIONAL_ROLES)} />
        <Route path="/timetable" element={withDashboard(<TimetableManagement />, TIMETABLE_ROLES)} />
        <Route path="/holidays" element={withDashboard(<HolidayManagement />, OPERATIONAL_ROLES)} />
        <Route path="/school-calendar" element={withDashboard(<SchoolCalendar />, SCHOOL_CALENDAR_ROLES)} />
        <Route path="/notice-board" element={withDashboard(<NoticeBoard />, NOTICE_BOARD_ROLES)} />
        <Route path="/exam-schedule" element={withDashboard(<ExamScheduleManagement />, OPERATIONAL_ROLES)} />
        <Route path="/bulk-upload" element={withDashboard(<BulkUploadCenter />, OPERATIONAL_ROLES)} />
        <Route path="/students" element={withDashboard(<StudentManagement />, OPERATIONAL_ROLES)} />
        <Route path="/students/add" element={withDashboard(<AddStudent />, OPERATIONAL_ROLES)} />
        <Route path="/students/profile" element={withDashboard(<StudentProfile />, OPERATIONAL_ROLES)} />
        <Route path="/student-subjects" element={<Navigate to="/syllabus" replace />} />
        <Route path="/students/promotion" element={withDashboard(<StudentPromotion />, OPERATIONAL_ROLES)} />
        <Route path="/staff" element={withDashboard(<StaffManagement />, OPERATIONAL_ROLES)} />
        <Route path="/staff/add" element={withDashboard(<AddStaff />, OPERATIONAL_ROLES)} />
        <Route path="/staff/login-management" element={withDashboard(<StaffLoginManagement />, OPERATIONAL_ROLES)} />
        <Route path="/fees/config" element={withDashboard(<FeeStructureConfig />, FEE_ROLES)} />
        <Route path="/fee-reminders" element={withDashboard(<FeeStructureConfig />, FEE_ROLES)} />
        <Route path="/leave" element={withDashboard(<LeaveManagement />, LEAVE_ROLES)} />
        <Route path="/academic-year" element={withDashboard(<AcademicYearConfig />, OPERATIONAL_ROLES)} />
        <Route path="/attendance-config" element={withDashboard(<AttendanceConfig />, OPERATIONAL_ROLES)} />
        <Route path="/working-calendar" element={withDashboard(<WorkingCalendarConfig />, OPERATIONAL_ROLES)} />
        <Route path="/attendance" element={withDashboard(<AttendanceManagement />, ['principal', 'administrator'])} />
        <Route path="/invoices" element={withDashboard(<InvoiceManagement />, FEE_ROLES)} />
        <Route path="/assets" element={withDashboard(<AssetManagement />)} />
        <Route path="/unauthorized" element={withDashboard(<Unauthorized />)} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <GlobalToastHost />
    </>
  );
}

export default App;
