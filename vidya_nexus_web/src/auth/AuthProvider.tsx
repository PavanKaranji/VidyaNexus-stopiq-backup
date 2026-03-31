import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ALL_ROLES, Permission, Role, RolePermissions } from './roles';
import { authService, type LoginResponse } from '../lib/apiServices';
import { getAccessToken, clearTokens } from '../lib/apiClient';

type AuthStorageShape = {
  id: string;
  name: string;
  email: string;
  role: Role;
  branchId?: string;
  branchName?: string;
};

export type AuthUser = AuthStorageShape;

interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  permissions: Permission[];
  isLoading: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  hasPermission: (permission: Permission) => boolean;
  availableRoles: Role[];
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = 'vidyanexus_auth_user';

const mapApiRoleToRole = (apiRole: string): Role => {
  switch (apiRole.toUpperCase()) {
    case 'SUPER_ADMIN':
    case 'ADMIN':
      return 'admin';
    case 'PRINCIPAL':
      return 'principal';
    case 'TEACHER':
      return 'teacher';
    case 'PARENT':
      return 'parent';
    case 'ACCOUNTANT':
      return 'accountant';
    case 'LIBRARIAN':
      return 'librarian';
    case 'LAB_INSTRUCTOR':
      return 'lab_instructor';
    default:
      return 'parent';
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize: check for stored token and validate it
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = getAccessToken();

        // If no token, clear everything and show login
        if (!token) {
          localStorage.removeItem(USER_STORAGE_KEY);
          setUser(null);
          setIsLoading(false);
          return;
        }

        // Validate token by fetching current user from API
        try {
          const apiUser = await authService.getCurrentUser();
          const authUser: AuthUser = {
            id: apiUser.id,
            name: apiUser.name,
            email: apiUser.email,
            role: mapApiRoleToRole(apiUser.role),
            branchId: apiUser.branchId,
            branchName: apiUser.branchName,
          };
          setUser(authUser);
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authUser));
        } catch (apiError) {
          // Token invalid or API unreachable - clear everything
          console.error('Auth validation failed:', apiError);
          clearTokens();
          localStorage.removeItem(USER_STORAGE_KEY);
          setUser(null);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        clearTokens();
        localStorage.removeItem(USER_STORAGE_KEY);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = useCallback(async ({ email, password, remember = true }: LoginPayload) => {
    setError(null);
    setIsLoading(true);

    try {
      // Validate inputs
      if (!email || !email.trim()) {
        throw new Error('Email is required.');
      }
      if (!password || !password.trim()) {
        throw new Error('Password is required.');
      }

      // Call real API - this will throw if it fails
      const response = await authService.login(email.trim(), password);

      const authUser: AuthUser = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: mapApiRoleToRole(response.user.role),
        branchId: response.user.branchId,
        branchName: response.user.branchName,
      };

      setUser(authUser);

      if (remember) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authUser));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed. Please check the API server is running.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await authService.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      localStorage.removeItem(USER_STORAGE_KEY);
      setIsLoading(false);
    }
  }, []);

  const permissions = useMemo(() => {
    if (!user) return [] as Permission[];
    return [...(RolePermissions[user.role] || [])] as Permission[];
  }, [user]);

  const hasPermission = useCallback(
    (permission: Permission) => {
      return permissions.includes(permission);
    },
    [permissions]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      permissions,
      isLoading,
      error,
      login,
      logout,
      hasPermission,
      availableRoles: ALL_ROLES,
    }),
    [user, permissions, isLoading, error, login, logout, hasPermission]
  );

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
