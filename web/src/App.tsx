import { type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { FEE_ROLES, OPERATIONAL_ROLES, SCHOOL_CALENDAR_ROLES, type Role } from './auth/roles';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import TimetableManagement from './pages/TimetableManagement';
import HolidayManagement from './pages/HolidayManagement';
import AddStudent from './pages/AddStudent';
import AddStaff from './pages/AddStaff';
import FeeStructureConfig from './pages/FeeStructureConfig';
import AcademicYearConfig from './pages/AcademicYearConfig';
import StudentPromotion from './pages/StudentPromotion';
import InvoiceManagement from './pages/InvoiceManagement';
import StaffLoginManagement from './pages/StaffLoginManagement';
import StudentManagement from './pages/StudentManagement';
import StudentProfile from './pages/StudentProfile';
import StaffManagement from './pages/StaffManagement';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import AssetManagement from './pages/AssetManagement';
import SetupDashboard from './pages/SetupDashboard';
import ClassSectionSetup from './pages/ClassSectionSetup';
import SubjectSetup from './pages/SubjectSetup';
import SyllabusConfiguration from './pages/SyllabusConfiguration';
import ClassTeacherAssignment from './pages/ClassTeacherAssignment';
import LeaveManagement from './pages/LeaveManagement';
import AttendanceConfig from './pages/AttendanceConfig';
import SchoolCalendar from './pages/SchoolCalendar';
import NoticeBoard from './pages/NoticeBoard';
import ExamScheduleManagement from './pages/ExamScheduleManagement';
import { GlobalToastHost } from './components/Toast';

const TIMETABLE_ROLES: Role[] = [
  'platform_admin',
  'administrator',
  'principal',
  'accountant',
  'teacher',
];

const LEAVE_ROLES: Role[] = [
  'platform_admin',
  'principal',
  'teacher',
  'parent',
];

const NOTICE_BOARD_ROLES: Role[] = [
  'platform_admin',
  'administrator',
  'principal',
];

const withDashboard = (page: ReactNode, allowedRoles?: Role[]) => (
  <ProtectedRoute allowedRoles={allowedRoles}>
    <DashboardLayout>{page}</DashboardLayout>
  </ProtectedRoute>
);

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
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
