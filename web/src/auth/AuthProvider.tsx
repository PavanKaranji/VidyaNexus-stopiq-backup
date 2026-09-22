import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  clearTokens,
  confirmServerPasswordSetup,
  confirmServerPasswordReset,
  getCurrentSessionUser,
  getStoredRefreshToken,
  loginWithPassword,
  logoutSession,
  refreshSession,
  requestServerPasswordReset,
  type NeonUser,
} from '../services/neonApi';
import { ALL_ROLES, mapApiRole, RolePermissions, type Permission, type Role } from './roles';
import {getPasswordLink} from './passwordLink';

export interface AuthUser {
  id: string;
  firebaseUid: string;
  name: string;
  email: string;
  role: Role;
  branchId: string | null;
  branchName: string;
  organizationId: string | null;
  organizationName: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  firebaseUser: null;
  permissions: Permission[];
  isLoading: boolean;
  error: string | null;
  requiresPasswordSetup: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  completePasswordSetup: (password: string) => Promise<void>;
  hasPermission: (permission: Permission) => boolean;
  availableRoles: Role[];
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function mapUserContext(ctx: NeonUser): AuthUser {
  return {
    id: ctx.id,
    firebaseUid: ctx.id,
    name: ctx.name,
    email: ctx.email,
    role: mapApiRole(ctx.role),
    branchId: ctx.branchId ?? null,
    branchName: '',
    organizationId: ctx.organizationId ?? null,
    organizationName: '',
  };
}

function passwordSetupRequired(ctx: NeonUser | null) {
  return Boolean(ctx?.requiresPasswordSetup || ctx?.passwordResetRequired);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requiresPasswordSetup, setRequiresPasswordSetup] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      setIsLoading(true);
      try {
        if (!getStoredRefreshToken()) {
          clearTokens();
          if (!cancelled) {
            setUser(null);
            setRequiresPasswordSetup(false);
            setError(null);
          }
          return;
        }

        await refreshSession();
        const ctx = await getCurrentSessionUser();
        if (!cancelled) {
          setUser(mapUserContext(ctx));
          setRequiresPasswordSetup(passwordSetupRequired(ctx));
          setError(null);
        }
      } catch (err) {
        console.warn('Failed to restore Neon API session:', err);
        clearTokens();
        if (!cancelled) {
          setUser(null);
          setRequiresPasswordSetup(false);
          setError(null);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    setError(null);
    setIsLoading(true);

    try {
      if (!email?.trim()) throw new Error('Email is required.');
      if (!password?.trim()) throw new Error('Password is required.');

      const result = await loginWithPassword(email.trim(), password);
      setUser(mapUserContext(result.user));
      setRequiresPasswordSetup(passwordSetupRequired(result.user));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed.';
      setUser(null);
      setRequiresPasswordSetup(false);
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await logoutSession();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      setRequiresPasswordSetup(false);
      setIsLoading(false);
    }
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      throw new Error('Email is required.');
    }
    await requestServerPasswordReset(normalizedEmail);
  }, []);

  const completePasswordSetup = useCallback(async (password: string) => {
    const link = getPasswordLink();
    if (!link) {
      throw new Error('Open the password setup or reset link from your email.');
    }
    await (link.purpose === 'setup' ? confirmServerPasswordSetup : confirmServerPasswordReset)(link.token, password);
    clearTokens();
    setUser(null);
    setRequiresPasswordSetup(false);
  }, []);

  const permissions = useMemo(() => {
    if (!user) return [] as Permission[];
    return [...(RolePermissions[user.role] || [])] as Permission[];
  }, [user]);

  const hasPermission = useCallback(
    (permission: Permission) => permissions.includes(permission),
    [permissions]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      firebaseUser: null,
      permissions,
      isLoading,
      error,
      requiresPasswordSetup,
      login,
      logout,
      requestPasswordReset,
      completePasswordSetup,
      hasPermission,
      availableRoles: ALL_ROLES,
    }),
    [
      user,
      permissions,
      isLoading,
      error,
      requiresPasswordSetup,
      login,
      logout,
      requestPasswordReset,
      completePasswordSetup,
      hasPermission,
    ]
  );

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 48, height: 48,
            border: '4px solid #6366f1',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px',
          }} />
          <p style={{ color: '#94a3b8', fontSize: 14 }}>Loading Vidya Nexus...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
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
