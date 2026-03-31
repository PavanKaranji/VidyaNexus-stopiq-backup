import { useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AppBar from '../components/AppBar';
import Footer from '../components/Footer';
import { useAuth } from '../auth/useAuth';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { user, logout, hasPermission } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const canManageFaculty = hasPermission('manageFaculty');
  const canViewReports = hasPermission('viewReports');
  const canGrade = hasPermission('gradeAssignments');

  const avatar = useMemo(() => {
    if (!user) return '';
    const initials = user.name
      .split(' ')
      .map((segment) => segment.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(initials)}`;
  }, [user]);

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userRole={user.role}
        canManageFaculty={canManageFaculty}
        canViewReports={canViewReports}
        canGrade={canGrade}
        onNavigate={(path) => {
          navigate(path);
          setSidebarOpen(false);
        }}
        onLogout={logout}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppBar user={{ ...user, avatar }} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-auto">
          <div className="mx-auto flex w-full max-w-7xl flex-col p-4 lg:p-6">
            {children}
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
