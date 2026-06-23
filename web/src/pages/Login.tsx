import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import {
  ConfirmationResult,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from 'firebase/auth';
import { getFirebaseAuth } from '../services/firebase';
import { useAuthContext } from '../auth/AuthProvider';

type AuthMode = 'password' | 'otp';

function normalizePhone(value: string) {
  const trimmed = value.trim().replace(/[()\s-]/g, '');
  if (trimmed.startsWith('+')) return trimmed;
  if (trimmed.length === 10) return `+91${trimmed}`;
  return trimmed;
}

function PasswordSetupView({
  onSubmit,
  busy,
  error,
}: {
  onSubmit: (password: string, confirmPassword: string) => Promise<void>;
  busy: boolean;
  error: string;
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
          Set your password
        </h2>
        <p style={{ margin: 0, color: '#64748b', fontSize: 14, lineHeight: 1.7 }}>
          Your account is ready, but password setup is still pending. Finish it once and the dashboard will unlock
          immediately.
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
        {busy ? 'Saving password...' : 'Complete setup'}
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

  const [mode, setMode] = useState<AuthMode>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [localError, setLocalError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [setupBusy, setSetupBusy] = useState(false);
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);
  const confirmationRef = useRef<ConfirmationResult | null>(null);

  useEffect(() => {
    return () => {
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    };
  }, []);

  const displayError = localError || authError || '';

  const currentResetEmail = useMemo(() => {
    if (resetEmail.trim()) return resetEmail.trim();
    if (email.trim()) return email.trim();
    return '';
  }, [email, resetEmail]);

  if (user && !requiresPasswordSetup) {
    return <Navigate to="/dashboard" replace />;
  }

  const ensureRecaptcha = async () => {
    if (recaptchaRef.current) {
      return recaptchaRef.current;
    }
    const verifier = new RecaptchaVerifier(getFirebaseAuth(), 'login-recaptcha', {
      size: 'invisible',
      callback: () => undefined,
      'expired-callback': () => {
        confirmationRef.current = null;
        setOtpSent(false);
      },
    });
    await verifier.render();
    recaptchaRef.current = verifier;
    return verifier;
  };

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

  const handleSendOtp = async (event: FormEvent) => {
    event.preventDefault();
    setLocalError('');
    setInfoMessage('');

    try {
      const normalizedPhone = normalizePhone(phone);
      if (!normalizedPhone || !/^\+[1-9]\d{9,14}$/.test(normalizedPhone)) {
        throw new Error('Enter a valid phone number, for example +919876543210.');
      }

      const verifier = await ensureRecaptcha();
      confirmationRef.current = await signInWithPhoneNumber(getFirebaseAuth(), normalizedPhone, verifier);
      setOtpSent(true);
      setInfoMessage(`OTP sent to ${normalizedPhone}.`);
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : 'Failed to send OTP.');
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    }
  };

  const handleVerifyOtp = async (event: FormEvent) => {
    event.preventDefault();
    setLocalError('');
    setInfoMessage('');
    try {
      if (!confirmationRef.current) {
        throw new Error('Request an OTP first.');
      }
      await confirmationRef.current.confirm(otpCode.trim());
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : 'OTP verification failed.');
    }
  };

  const handlePasswordSetup = async (newPassword: string, confirmPassword: string) => {
    setLocalError('');
    setInfoMessage('');
    if (!newPassword.trim()) {
      setLocalError('New password is required.');
      return;
    }
    if (newPassword.trim().length < 8) {
      setLocalError('Use at least 8 characters for the new password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError('The password confirmation does not match.');
      return;
    }

    try {
      setSetupBusy(true);
      await completePasswordSetup(newPassword);
      setInfoMessage('Password setup completed successfully.');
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

        {user && requiresPasswordSetup ? (
          <PasswordSetupView onSubmit={handlePasswordSetup} busy={setupBusy} error={displayError} />
        ) : (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                padding: 6,
                borderRadius: 16,
                background: '#EEF2FF',
                marginBottom: 24,
              }}
            >
              {([
                { key: 'password', label: 'Email / Password' },
                { key: 'otp', label: 'Phone OTP' },
              ] as const).map((option) => {
                const active = mode === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => {
                      setMode(option.key);
                      setOtpSent(false);
                      setLocalError('');
                      setInfoMessage('');
                    }}
                    style={{
                      border: 'none',
                      borderRadius: 12,
                      padding: '12px 10px',
                      background: active ? 'linear-gradient(135deg, #1E3A8A, #3B5BDB)' : 'transparent',
                      color: active ? '#fff' : '#475569',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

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

            {mode === 'password' ? (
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
            ) : (
              <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Registered phone number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    required
                    placeholder="+919876543210"
                    style={inputStyle}
                  />
                </div>

                {otpSent && (
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', color: '#0f172a', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                      OTP
                    </label>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(event) => setOtpCode(event.target.value)}
                      required
                      placeholder="Enter the 6-digit OTP"
                      style={inputStyle}
                    />
                  </div>
                )}

                <button type="submit" disabled={isLoading} style={primaryButtonStyle(isLoading)}>
                  {isLoading ? 'Processing...' : otpSent ? 'Verify OTP' : 'Send OTP'}
                </button>

                {otpSent && (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtpCode('');
                      setInfoMessage('');
                    }}
                    style={{
                      marginTop: 12,
                      width: '100%',
                      padding: '12px 0',
                      borderRadius: 12,
                      border: '1px solid #CBD5E1',
                      background: '#fff',
                      color: '#334155',
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Change phone number
                  </button>
                )}
              </form>
            )}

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
