import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Permission } from './roles';
import { useAuth } from './useAuth';

interface ProtectedRouteProps {
  permissions?: Permission[];
  children: ReactNode;
}

export function ProtectedRoute({ permissions, children }: ProtectedRouteProps) {
  const { user, hasPermission } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (permissions && permissions.length > 0) {
    const permitted = permissions.some((permission) => hasPermission(permission));
    if (!permitted) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
}
