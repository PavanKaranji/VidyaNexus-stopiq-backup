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
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  type User as FirebaseUser,
} from 'firebase/auth';
import { getFirebaseAuth } from '../services/firebase';
import {
  completePasswordSetup as completePasswordSetupRequest,
  getCurrentUserContext,
  type UserContext,
} from '../services/dataconnect';
import { ALL_ROLES, mapApiRole, RolePermissions, type Permission, type Role } from './roles';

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
  firebaseUser: FirebaseUser | null;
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

function mapUserContext(ctx: UserContext): AuthUser {
  return {
    id: ctx.id,
    firebaseUid: ctx.firebaseUid,
    name: ctx.name,
    email: ctx.email,
    role: mapApiRole(ctx.role),
    branchId: ctx.branchId ?? null,
    branchName: ctx.branch?.name || '',
    organizationId: ctx.organizationId ?? null,
    organizationName: ctx.organization?.name || '',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requiresPasswordSetup, setRequiresPasswordSetup] = useState(false);

  // Listen for Firebase Auth state changes
  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setIsLoading(true);
      if (fbUser) {
        setFirebaseUser(fbUser);
        try {
          const ctx = await getCurrentUserContext();
          if (ctx) {
            setUser(mapUserContext(ctx));
            setError(null);
            setRequiresPasswordSetup(Boolean(ctx.requiresPasswordSetup));
          } else {
            console.warn('Firebase user exists but no Data Connect user profile found.');
            setUser(null);
            setError('Your account is not provisioned in VidyaNexus. Contact your administrator.');
            setRequiresPasswordSetup(false);
          }
        } catch (err) {
          console.error('Failed to fetch user context from Data Connect:', err);
          setUser(null);
          setError('Failed to load user profile.');
          setRequiresPasswordSetup(false);
        }
      } else {
        setFirebaseUser(null);
        setUser(null);
        setRequiresPasswordSetup(false);
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    setError(null);
    setIsLoading(true);

    try {
      if (!email?.trim()) throw new Error('Email is required.');
      if (!password?.trim()) throw new Error('Password is required.');

      const auth = getFirebaseAuth();
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // onAuthStateChanged will handle the rest
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message.replace('Firebase: ', '').replace(/\(auth\/.*\)/, '').trim()
          : 'Login failed.';
      setError(message);
      setIsLoading(false);
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      const auth = getFirebaseAuth();
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      setFirebaseUser(null);
      setRequiresPasswordSetup(false);
      setIsLoading(false);
    }
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      throw new Error('Email is required.');
    }
    const auth = getFirebaseAuth();
    await sendPasswordResetEmail(auth, normalizedEmail);
  }, []);

  const completePasswordSetup = useCallback(async (password: string) => {
    const auth = getFirebaseAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('Sign in again to complete password setup.');
    }
    if (!password.trim()) {
      throw new Error('Password is required.');
    }
    await updatePassword(currentUser, password.trim());
    await completePasswordSetupRequest();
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
      firebaseUser,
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
      firebaseUser,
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
