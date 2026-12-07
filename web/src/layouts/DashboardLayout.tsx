import { useMemo, useState, useEffect, useRef, type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AppBar from '../components/AppBar';
import Footer from '../components/Footer';
import { useAuthContext as useAuth } from '../auth/useAuth';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, hasPermission } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const canGrade = hasPermission('manageAssignments' as any) || user?.role === 'teacher';

  const avatar = useMemo(() => {
    if (!user) return '';
    const initials = user.name
      .split(' ')
      .map((segment: string) => segment.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return `https://ui-avatars.com/api/?background=1E3A8A&color=fff&name=${encodeURIComponent(initials)}`;
  }, [user]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--vn-surface-app)]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userRole={user.role}
        canGrade={canGrade}
        onNavigate={(path) => {
          navigate(path);
          setSidebarOpen(false);
        }}
        onLogout={logout}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-[272px]">
        <AppBar user={{ ...user, avatar }} onMenuClick={() => setSidebarOpen(true)} />
        <main ref={mainRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 lg:px-8 lg:py-7">
            {import.meta.env.VITE_STOPIQ_ACCESS_ENABLED === 'true' && ['administrator','principal'].includes(user.role) && <button className="self-start rounded-lg border px-4 py-3" onClick={() => navigate('/transport-access')}>Transport access</button>}
            {children}
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
