import { Navigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';
import { PLATFORM_ROLES, type Role } from './roles';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isLoading, requiresPasswordSetup } = useAuthContext();

  if (isLoading) return null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiresPasswordSetup) {
    return <Navigate to="/login?mode=setup" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (PLATFORM_ROLES.includes(user.role)) {
      return <Navigate to="/platform" replace />;
    }
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
