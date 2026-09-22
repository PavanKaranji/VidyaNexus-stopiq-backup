import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getAttendanceModeStatus,
  getAcademicYears,
  setAttendanceMode,
  type AttendanceModeStatus,
  type AcademicYearRecord,
} from '../services/schoolApi';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  backdropFilter: 'blur(10px)',
  borderRadius: 18,
  padding: 24,
  border: '1px solid rgba(99, 102, 241, 0.16)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.18)',
};

type AttendanceModeValue = 'per_day' | 'per_period';

export default function AttendanceConfig() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [years, setYears] = useState<AcademicYearRecord[]>([]);
  const [loadError, setLoadError] = useState('');
  const canManage = ['principal', 'administrator'].includes(user?.role ?? '');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'warning'>('success');
  const [selectedMode, setSelectedMode] = useState<AttendanceModeValue>('per_day');
  const [activeYearStatus, setActiveYearStatus] = useState<AttendanceModeStatus | null>(null);

  const activeYear = years.find((y) => y.isActive);
  const currentMode = (activeYear?.attendanceMode as AttendanceModeValue | null) ?? null;
  const hasAttendanceData = activeYearStatus?.hasAttendanceData ?? false;
  const isLocked = activeYearStatus ? !activeYearStatus.canChange : false;
  const hasSavedMode = Boolean(currentMode);
  const isDirty = currentMode ? selectedMode !== currentMode : false;
  const canContinue = Boolean(activeYear && hasSavedMode && (!isDirty || isLocked));
  const primaryActionDisabled = !canManage || loading || Boolean(loadError) || saving || !activeYear || (isLocked && !hasSavedMode);
  const primaryActionLabel = saving
    ? 'Saving…'
    : canContinue
      ? 'Continue to Working Calendar'
      : `${currentMode ? 'Update' : 'Set'} Attendance Mode to "${selectedMode === 'per_day' ? 'Per Day' : 'Per Period'}"`;

  const loadData = useCallback(async () => {
    if (!user?.branchId) { setLoading(false); return; }
    setLoading(true);
    try {
      const data = await getAcademicYears(user.branchId);
      const ay = data.years;
      setYears(ay);
      const active = ay.find((y) => y.isActive);
      if (active?.attendanceMode) {
        setSelectedMode(active.attendanceMode as AttendanceModeValue);
      }
      if (active) {
          const status = await getAttendanceModeStatus(user.branchId, active.id);
          setActiveYearStatus(status);
          if (status.attendanceMode) {
            setSelectedMode(status.attendanceMode);
          }
      } else setActiveYearStatus(null);
      setLoadError('');
    } catch (error) {
      setActiveYearStatus(null);
      setLoadError(error instanceof Error ? error.message : 'Could not load attendance configuration.');
    } finally { setLoading(false); }
  }, [user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData();
  });

  const handleSave = async () => {
    if (!activeYear || !canManage || loadError || loading) return;
    if (isLocked) {
      setMessage('Attendance mode is locked for the current academic year. You can change this only when creating a new academic year.');
      setMessageType('warning');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const status = await setAttendanceMode(activeYear.id, selectedMode);
      setActiveYearStatus(status);
      setYears((prev) => prev.map((y) => y.id === activeYear.id ? { ...y, attendanceMode: status.attendanceMode } : y));
      setSelectedMode(status.attendanceMode ?? selectedMode);
      setMessage(
        status.attendanceMode
          ? `Attendance mode set to "${status.attendanceMode === 'per_day' ? 'Per Day' : 'Per Period'}" for ${activeYear.name}.`
          : 'Attendance mode updated.'
      );
      setMessageType('success');
      notifySetupChanged();
      setTimeout(() => navigate('/working-calendar'), 1200);
    } catch (e: any) {
      console.error(e);
      setMessage(e?.message ?? e?.details ?? 'Failed to set attendance mode.');
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  const handlePrimaryAction = () => {
    if (canContinue) {
      navigate('/working-calendar');
      return;
    }
    void handleSave();
  };

  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 720 }}>
      <LoadingOverlay visible={loading} message="Loading attendance configuration…" hint="Fetching academic year and attendance settings." />
      <div>
        <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Attendance Configuration</h1>
        <p style={{ margin: '6px 0 0', color: '#475569', fontSize: 13, fontWeight: 600 }}>
          Choose how attendance is recorded for the current academic year. The mode stays fixed once attendance starts.
        </p>
      </div>

      {message && (
        <div style={{
          ...cardStyle,
          color: messageType === 'success' ? '#86efac' : messageType === 'warning' ? '#fde68a' : '#fca5a5',
          borderColor: messageType === 'success' ? 'rgba(34,197,94,0.35)' : messageType === 'warning' ? 'rgba(245,158,11,0.35)' : 'rgba(239,68,68,0.35)',
        }}>
          {message}
        </div>
      )}

      {loadError && <div role="alert">{loadError} <button onClick={() => void loadData()}>Retry</button></div>}
      {!canManage && <p>Only Principal and Administrator can change attendance configuration.</p>}
      {loading || loadError ? null : !activeYear ? (
        <div style={cardStyle}>
          <p style={{ color: '#fde68a', margin: 0 }}>No active academic year found. Please create an academic year first.</p>
        </div>
      ) : (
        <>
          <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ color: '#f1f5f9', fontSize: 16, fontWeight: 600 }}>{activeYear.name}</span>
              <span style={{ color: '#94a3b8', fontSize: 12, marginLeft: 12 }}>
                {activeYear.startDate ? new Date(activeYear.startDate).toLocaleDateString('en-IN', {timeZone: 'UTC'}) : 'Not set'} – {activeYear.endDate ? new Date(activeYear.endDate).toLocaleDateString('en-IN', {timeZone: 'UTC'}) : 'Not set'}
              </span>
            </div>
            {currentMode && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                background: isLocked ? 'rgba(245, 158, 11, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                color: isLocked ? '#fbbf24' : '#93c5fd',
              }}>
                {isLocked ? '🔒' : '🧭'} {currentMode === 'per_day' ? 'Per Day' : 'Per Period'} {isLocked ? '— Locked' : '— Configured'}
              </span>
            )}
          </div>

          <div style={{ ...cardStyle, display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <span style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: hasAttendanceData ? 'rgba(245,158,11,0.14)' : 'rgba(34,197,94,0.14)',
                color: hasAttendanceData ? '#fbbf24' : '#86efac',
                fontSize: 12,
                fontWeight: 700,
              }}>
                {hasAttendanceData ? 'Attendance already recorded' : 'No attendance recorded yet'}
              </span>
              {activeYearStatus && (
                <>
                  <span style={{ color: activeYearStatus.dailyAttendanceCount > 0 ? '#fbbf24' : '#94a3b8', fontSize: 12 }}>
                    {activeYearStatus.dailyAttendanceCount > 0 ? 'Daily attendance detected' : 'No daily attendance yet'}
                  </span>
                  <span style={{ color: activeYearStatus.periodAttendanceCount > 0 ? '#fbbf24' : '#94a3b8', fontSize: 12 }}>
                    {activeYearStatus.periodAttendanceCount > 0 ? 'Period attendance detected' : 'No period attendance yet'}
                  </span>
                </>
              )}
            </div>
            <p style={{ margin: 0, color: '#cbd5e1', fontSize: 12, lineHeight: 1.5 }}>
              {
                'Select the attendance mode for this academic year before teachers begin recording attendance.'}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {/* Per Day Option */}
            <button
              type="button"
              disabled={isLocked || !canManage || Boolean(loadError)}
              onClick={() => setSelectedMode('per_day')}
              style={{
                ...cardStyle,
                cursor: isLocked ? 'not-allowed' : 'pointer',
                opacity: isLocked && currentMode !== 'per_day' ? 0.4 : 1,
                borderColor: selectedMode === 'per_day' ? 'rgba(34, 197, 94, 0.5)' : 'rgba(99, 102, 241, 0.16)',
                background: selectedMode === 'per_day' ? 'rgba(34, 197, 94, 0.08)' : 'rgba(30, 41, 59, 0.72)',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{
                  width: 36, height: 36, borderRadius: 999, display: 'grid', placeItems: 'center',
                  background: selectedMode === 'per_day' ? 'rgba(34,197,94,0.2)' : 'rgba(100,116,139,0.16)',
                  color: selectedMode === 'per_day' ? '#86efac' : '#94a3b8',
                  fontSize: 18, fontWeight: 900,
                }}>
                  {selectedMode === 'per_day' ? '✓' : '📋'}
                </span>
                <span style={{ color: '#f8fafc', fontSize: 16, fontWeight: 700 }}>Per Day</span>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                One attendance per student per day. Only class teacher and principal can mark attendance.
              </p>
            </button>

            {/* Per Period Option */}
            <button
              type="button"
              disabled={isLocked || !canManage || Boolean(loadError)}
              onClick={() => setSelectedMode('per_period')}
              style={{
                ...cardStyle,
                cursor: isLocked ? 'not-allowed' : 'pointer',
                opacity: isLocked && currentMode !== 'per_period' ? 0.4 : 1,
                borderColor: selectedMode === 'per_period' ? 'rgba(59, 130, 246, 0.5)' : 'rgba(99, 102, 241, 0.16)',
                background: selectedMode === 'per_period' ? 'rgba(59, 130, 246, 0.08)' : 'rgba(30, 41, 59, 0.72)',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{
                  width: 36, height: 36, borderRadius: 999, display: 'grid', placeItems: 'center',
                  background: selectedMode === 'per_period' ? 'rgba(59,130,246,0.2)' : 'rgba(100,116,139,0.16)',
                  color: selectedMode === 'per_period' ? '#93c5fd' : '#94a3b8',
                  fontSize: 18, fontWeight: 900,
                }}>
                  {selectedMode === 'per_period' ? '✓' : '⏰'}
                </span>
                <span style={{ color: '#f8fafc', fontSize: 16, fontWeight: 700 }}>Per Period</span>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                Attendance per period based on timetable. Subject teachers handle their own periods.
              </p>
            </button>
          </div>

          {isLocked && (
            <div style={{
              ...cardStyle,
              borderColor: 'rgba(245, 158, 11, 0.3)',
              background: 'rgba(245, 158, 11, 0.06)',
            }}>
              <p style={{ margin: 0, color: '#fde68a', fontSize: 13, fontWeight: 600 }}>
                ⚠️ Attendance mode is locked for the current academic year.
              </p>
              <p style={{ margin: '8px 0 0', color: '#cbd5e1', fontSize: 12 }}>
                You can change this only when creating a new academic year or before any attendance is recorded.
              </p>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
            onClick={handlePrimaryAction}
            disabled={primaryActionDisabled}
            style={{
              border: 'none', borderRadius: 12, cursor: primaryActionDisabled ? 'not-allowed' : 'pointer',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: '#fff', padding: '12px 28px', fontWeight: 700, fontSize: 14,
              opacity: primaryActionDisabled ? 0.7 : 1,
            }}
          >
            {primaryActionLabel}
          </button>
          </div>
        </>
      )}
    </div>
  );
}
