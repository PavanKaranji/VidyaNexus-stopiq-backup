import { type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './auth/ProtectedRoute';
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
import StaffManagement from './pages/StaffManagement';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import AssetManagement from './pages/AssetManagement';

const withDashboard = (page: ReactNode) => (
  <ProtectedRoute>
    <DashboardLayout>{page}</DashboardLayout>
  </ProtectedRoute>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={withDashboard(<DashboardHome />)} />
      <Route path="/timetable" element={withDashboard(<TimetableManagement />)} />
      <Route path="/holidays" element={withDashboard(<HolidayManagement />)} />
      <Route path="/students" element={withDashboard(<StudentManagement />)} />
      <Route path="/students/add" element={withDashboard(<AddStudent />)} />
      <Route path="/students/promotion" element={withDashboard(<StudentPromotion />)} />
      <Route path="/staff" element={withDashboard(<StaffManagement />)} />
      <Route path="/staff/add" element={withDashboard(<AddStaff />)} />
      <Route path="/staff/login-management" element={withDashboard(<StaffLoginManagement />)} />
      <Route path="/fees/config" element={withDashboard(<FeeStructureConfig />)} />
      <Route path="/academic-year" element={withDashboard(<AcademicYearConfig />)} />
      <Route path="/invoices" element={withDashboard(<InvoiceManagement />)} />
      <Route path="/assets" element={withDashboard(<AssetManagement />)} />
      <Route path="/unauthorized" element={withDashboard(<Unauthorized />)} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
