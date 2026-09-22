import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import { PLATFORM_ROLES } from '../auth/roles';
import {getPasswordLink} from '../auth/passwordLink';

function PasswordSetupView({
  onSubmit,
  busy,
  error,
  purpose,
}: {
  onSubmit: (password: string, confirmPassword: string) => Promise<void>;
  busy: boolean;
  error: string;
  purpose: 'setup' | 'reset';
}) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSubmit(password, confirmPassword);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 24 }}>
        <h2
          style={{
            margin: '0 0 8px',
            fontSize: 24,
            fontWeight: 800,
            color: '#0f172a',
            letterSpacing: '-0.03em',
          }}
        >
          {purpose === 'setup' ? 'Set your password' : 'Reset your password'}
        </h2>
        <p style={{ margin: 0, color: '#64748b', fontSize: 14, lineHeight: 1.7 }}>
          Choose a new password, then sign in using your usual web or mobile app.
        </p>
      </div>

      {error && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 12,
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            color: '#B91C1C',
            fontSize: 13,
            marginBottom: 20,
            fontWeight: 500,
          }}
        >
          {error}
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
          New password
        </label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          placeholder="Create a secure password"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 28 }}>
        <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
          Confirm password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
          placeholder="Re-enter the same password"
          style={inputStyle}
        />
      </div>

      <button type="submit" disabled={busy} style={primaryButtonStyle(busy)}>
        {busy ? 'Saving password...' : purpose === 'setup' ? 'Complete setup' : 'Reset password'}
      </button>
    </form>
  );
}

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: 12,
  border: '1px solid #E2E8F0',
  background: '#F8FAFC',
  color: '#0f172a',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
};

function primaryButtonStyle(disabled: boolean): CSSProperties {
  return {
    width: '100%',
    padding: '14px 0',
    borderRadius: 14,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? '#93B2F8' : 'linear-gradient(135deg, #1E3A8A, #3B5BDB)',
    color: '#fff',
    fontSize: 15,
    fontWeight: 700,
    transition: 'all 0.2s',
    boxShadow: disabled ? 'none' : '0 16px 28px rgba(30, 58, 138, 0.24)',
    letterSpacing: '0.01em',
  };
}

export default function Login() {
  const {
    user,
    login,
    error: authError,
    isLoading,
    requiresPasswordSetup,
    requestPasswordReset,
    completePasswordSetup,
  } = useAuthContext();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [setupBusy, setSetupBusy] = useState(false);

  const displayError = localError || authError || '';
  const [passwordLink, setPasswordLink] = useState(getPasswordLink);

  useEffect(() => {
    const updateLink = () => {
      setPasswordLink(getPasswordLink());
      setLocalError('');
      setInfoMessage('');
    };
    window.addEventListener('hashchange', updateLink);
    window.addEventListener('popstate', updateLink);
    return () => {
      window.removeEventListener('hashchange', updateLink);
      window.removeEventListener('popstate', updateLink);
    };
  }, []);

  const currentResetEmail = useMemo(() => {
    if (resetEmail.trim()) return resetEmail.trim();
    if (email.trim()) return email.trim();
    return '';
  }, [email, resetEmail]);

  if (user && !requiresPasswordSetup && !passwordLink) {
    return <Navigate to={PLATFORM_ROLES.includes(user.role) ? '/platform' : '/dashboard'} replace />;
  }

  const handlePasswordLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLocalError('');
    setInfoMessage('');
    try {
      await login({ email, password });
    } catch {
      // AuthProvider already stores the error.
    }
  };

  const handlePasswordSetup = async (newPassword: string, confirmPassword: string) => {
    setLocalError('');
    setInfoMessage('');
    if (!newPassword.trim()) {
      setLocalError('New password is required.');
      return;
    }
    if (newPassword.length < 10) {
      setLocalError('Use at least 10 characters for the new password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError('The password confirmation does not match.');
      return;
    }

    try {
      setSetupBusy(true);
      await completePasswordSetup(newPassword);
      setInfoMessage('Password saved. Sign in using your usual web or mobile app.');
      window.history.replaceState(null, '', '/login');
      setPasswordLink(null);
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : 'Failed to complete password setup.');
    } finally {
      setSetupBusy(false);
    }
  };

  const handlePasswordReset = async () => {
    setLocalError('');
    setInfoMessage('');
    try {
      setResetBusy(true);
      await requestPasswordReset(currentResetEmail);
      setInfoMessage('Password reset email sent. Ask the user to check their inbox.');
      setShowReset(false);
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : 'Failed to send password reset email.');
    } finally {
      setResetBusy(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 48%, #4F6DFF 100%)',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'fixed',
          top: '-14%',
          right: '-8%',
          width: 460,
          height: 460,
          borderRadius: '50%',
          background: 'rgba(147, 197, 253, 0.16)',
          filter: 'blur(96px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: '-18%',
          left: '-10%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'rgba(191, 219, 254, 0.18)',
          filter: 'blur(88px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: 468,
          padding: '40px 38px',
          borderRadius: 28,
          background: 'rgba(255,255,255,0.98)',
          boxShadow: '0 34px 96px rgba(15, 23, 42, 0.22)',
          position: 'relative',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 34 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              background: 'linear-gradient(135deg, #1E3A8A, #4F6DFF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              fontSize: 28,
              fontWeight: 800,
              color: '#fff',
              boxShadow: '0 12px 28px rgba(30, 58, 138, 0.24)',
            }}
          >
            VN
          </div>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: '#0f172a',
              margin: 0,
              letterSpacing: '-0.03em',
            }}
          >
            VidyaNexus
          </h1>
          <p style={{ color: '#64748b', fontSize: 14, marginTop: 8 }}>
            Stable access for web, mobile, and real-time school operations
          </p>
        </div>

        {(user && requiresPasswordSetup) || passwordLink ? (
          <PasswordSetupView key={passwordLink?.token} onSubmit={handlePasswordSetup} busy={setupBusy} error={displayError} purpose={passwordLink?.purpose ?? 'setup'} />
        ) : (
          <>
            {displayError && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#FEF2F2',
                  border: '1px solid #FECACA',
                  color: '#B91C1C',
                  fontSize: 13,
                  marginBottom: 18,
                  fontWeight: 500,
                }}
              >
                {displayError}
              </div>
            )}

            {infoMessage && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  color: '#1D4ED8',
                  fontSize: 13,
                  marginBottom: 18,
                  fontWeight: 500,
                }}
              >
                {infoMessage}
              </div>
            )}

            <form onSubmit={handlePasswordLogin}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@school.com"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  style={inputStyle}
                />
              </div>

              <button id="login-submit" type="submit" disabled={isLoading} style={primaryButtonStyle(isLoading)}>
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setShowReset((current) => !current);
                  setLocalError('');
                  setInfoMessage('');
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#1E3A8A',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Forgot password?
              </button>

              {showReset && (
                <div
                  style={{
                    marginTop: 12,
                    borderRadius: 16,
                    border: '1px solid #E2E8F0',
                    background: '#F8FAFC',
                    padding: 14,
                  }}
                >
                  <div style={{ color: '#334155', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Send password reset email
                  </div>
                  <input
                    type="email"
                    value={currentResetEmail}
                    onChange={(event) => setResetEmail(event.target.value)}
                    placeholder="staff@school.com"
                    style={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    disabled={resetBusy}
                    style={{
                      marginTop: 12,
                      width: '100%',
                      padding: '12px 0',
                      borderRadius: 12,
                      border: 'none',
                      background: resetBusy ? '#BFDBFE' : '#DBEAFE',
                      color: '#1D4ED8',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: resetBusy ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {resetBusy ? 'Sending reset email...' : 'Send reset email'}
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        <div id="login-recaptcha" style={{ minHeight: 1 }} />

        <p style={{ textAlign: 'center', color: '#94A3B8', fontSize: 12, marginTop: 26, marginBottom: 0 }}>
          © Adyantha Fusions Pvt. Ltd. — Built for Modern School Management
        </p>
      </div>
    </div>
  );
}
