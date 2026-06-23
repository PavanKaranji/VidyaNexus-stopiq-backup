import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getPrincipalSetup,
  createAcademicYear,
  type AcademicYearRecord,
} from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)',
  borderRadius: 16, padding: 24,
  border: '1px solid rgba(99, 102, 241, 0.15)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
};

function formatAcademicYearName(startYear: number, endYear: number) {
  return `${startYear}-${String(endYear % 100).padStart(2, '0')}`;
}

function parseAcademicYearName(value: string) {
  const normalized = value.trim().replace(/\s+/g, '');
  const shortMatch = normalized.match(/^(\d{4})-(\d{2})$/);
  if (shortMatch) {
    const startYear = Number(shortMatch[1]);
    let endYear = Math.floor(startYear / 100) * 100 + Number(shortMatch[2]);
    if (endYear < startYear) {
      endYear += 100;
    }
    if (endYear === startYear + 1) {
      return { startYear, endYear };
    }
  }

  const longMatch = normalized.match(/^(\d{4})-(\d{4})$/);
  if (longMatch) {
    const startYear = Number(longMatch[1]);
    const endYear = Number(longMatch[2]);
    if (endYear === startYear + 1) {
      return { startYear, endYear };
    }
  }

  return null;
}

function normalizeAcademicYearIdentity(input: {
  name?: string | null;
  startDate?: string | null;
  endDate?: string | null;
}) {
  const startYear = input.startDate ? Number(input.startDate.slice(0, 4)) : NaN;
  const endYear = input.endDate ? Number(input.endDate.slice(0, 4)) : NaN;
  if (Number.isFinite(startYear) && Number.isFinite(endYear) && endYear === startYear + 1) {
    return `${startYear}-${endYear}`;
  }

  const parsed = parseAcademicYearName(input.name ?? '');
  if (parsed) {
    return `${parsed.startYear}-${parsed.endYear}`;
  }

  return String(input.name ?? '').trim().toLowerCase();
}

function canonicalAcademicYearName(input: {
  name?: string | null;
  startDate?: string | null;
  endDate?: string | null;
}) {
  const startYear = input.startDate ? Number(input.startDate.slice(0, 4)) : NaN;
  const endYear = input.endDate ? Number(input.endDate.slice(0, 4)) : NaN;
  if (Number.isFinite(startYear) && Number.isFinite(endYear) && endYear === startYear + 1) {
    return formatAcademicYearName(startYear, endYear);
  }

  const parsed = parseAcademicYearName(input.name ?? '');
  if (parsed) {
    return formatAcademicYearName(parsed.startYear, parsed.endYear);
  }

  return String(input.name ?? '').trim();
}

function academicYearForDate(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const startYear = month < 3 ? year - 1 : year;
  return {
    name: formatAcademicYearName(startYear, startYear + 1),
    startDate: `${startYear}-04-01`,
    endDate: `${startYear + 1}-03-31`,
  };
}

function suggestAcademicYear(existingYears: AcademicYearRecord[]) {
  let suggestion = academicYearForDate(new Date());
  const existing = new Set(existingYears.map((year) => year.name.trim().toLowerCase()));

  while (existing.has(suggestion.name.toLowerCase())) {
    const startYear = Number(suggestion.startDate.slice(0, 4)) + 1;
    suggestion = {
      name: formatAcademicYearName(startYear, startYear + 1),
      startDate: `${startYear}-04-01`,
      endDate: `${startYear + 1}-03-31`,
    };
  }

  return { ...suggestion, isActive: !existingYears.some((year) => year.isActive) };
}

export default function AcademicYearConfig() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [years, setYears] = useState<AcademicYearRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({ name: '', startDate: '', endDate: '', isActive: false });
  const hasConfiguredYears = years.length > 0;

  const loadData = useCallback(async (): Promise<AcademicYearRecord[]> => {
    if (!user?.branchId) {
      setLoading(false);
      return [];
    }
    setLoading(true);
    try {
      const data = await getPrincipalSetup(user.branchId);
      setYears(data.academicYears);
      return data.academicYears;
    } catch (e) {
      console.error(e);
      return [];
    }
    finally { setLoading(false); }
  }, [user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData();
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.branchId || !user?.organizationId) return;
    const normalizedName = canonicalAcademicYearName(form);
    const duplicate = years.find((year) =>
      normalizeAcademicYearIdentity(year) === normalizeAcademicYearIdentity({
        name: normalizedName,
        startDate: form.startDate,
        endDate: form.endDate,
      })
    );
    if (duplicate) {
      setMessage(`Academic year ${duplicate.name} already exists. Use the suggested next academic year instead.`);
      setForm(suggestAcademicYear(years));
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const created = await createAcademicYear({
        organizationId: user.organizationId,
        branchId: user.branchId,
        name: normalizedName,
        startDate: form.startDate,
        endDate: form.endDate,
        isActive: form.isActive,
      });
      const createdYear: AcademicYearRecord = {
        id: created.academicYear_insert.id,
        name: normalizedName,
        startDate: form.startDate,
        endDate: form.endDate,
        isActive: form.isActive,
      };
      setShowForm(false);
      setForm({ name: '', startDate: '', endDate: '', isActive: false });
      const refreshedYears = await loadData();
      if (!refreshedYears.some((year) => year.id === createdYear.id)) {
        setYears((currentYears) => [createdYear, ...currentYears.filter((year) => year.id !== createdYear.id)]);
      }
      notifySetupChanged();
      navigate('/attendance-config');
    } catch (e) {
      console.error(e);
      setMessage('Could not create academic year. Please check for duplicate year details and try again.');
    }
    finally { setSaving(false); }
  };

  return (
    <div>
      <LoadingOverlay visible={loading} message="Loading academic years…" hint="Fetching configured year periods." />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', margin: 0 }}>Academic Year</h1>
          <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>Configure academic year periods</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {hasConfiguredYears && (
            <button
              type="button"
              onClick={() => navigate('/attendance-config')}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                border: '1px solid rgba(148,163,184,0.25)',
                cursor: 'pointer',
                background: 'rgba(15,23,42,0.65)',
                color: '#cbd5e1',
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Continue to Attendance
            </button>
          )}
          {(user?.role === 'principal' || user?.role === 'accountant' || user?.role === 'administrator') && (
            <button onClick={() => {
              if (!showForm) setForm(suggestAcademicYear(years));
              setShowForm(!showForm);
            }} style={{
              padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#fff', fontWeight: 600, fontSize: 13,
            }}>
              {showForm ? 'Cancel' : '+ New Academic Year'}
            </button>
          )}
        </div>
      </div>

      {message && <div style={{ ...cardStyle, color: '#fde68a', borderColor: 'rgba(245,158,11,0.35)', marginBottom: 24 }}>{message}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} style={{ ...cardStyle, marginBottom: 24 }}>
          <p style={{ color: '#bfdbfe', fontSize: 13, margin: '0 0 16px' }}>
            Dates are auto-filled using the April-March school year rule and remain editable if your school needs a correction.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {(['name', 'startDate', 'endDate'] as const).map((field) => (
              <div key={field}>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4, textTransform: 'capitalize' }}>{field.replace(/([A-Z])/g, ' $1')}</label>
                <input
                  type={field.includes('Date') ? 'date' : 'text'}
                  value={form[field]}
                  onChange={(e) => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                  required
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 8,
                    border: '1px solid rgba(148,163,184,0.2)',
                    background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13,
                    outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm(prev => ({ ...prev, isActive: e.target.checked }))} />
              <label style={{ color: '#cbd5e1', fontSize: 13 }}>Set as active year</label>
            </div>
          </div>
          <p style={{ margin: '14px 0 0', color: '#94a3b8', fontSize: 12 }}>
            Attendance mode is configured in the next setup step and stays tied to the academic year.
          </p>
          <button type="submit" disabled={saving} style={{
            marginTop: 16, padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#fff', fontWeight: 600, fontSize: 13,
          }}>
            {saving ? 'Saving…' : 'Create Academic Year'}
          </button>
        </form>
      )}

      {!loading && years.length === 0 ? (
        <div style={cardStyle}><p style={{ color: '#64748b' }}>No academic years configured yet.</p></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {years.map((year) => (
            <div key={year.id} style={{
              ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <span style={{ color: '#f1f5f9', fontSize: 16, fontWeight: 600 }}>{year.name}</span>
                <span style={{ color: '#94a3b8', fontSize: 12, marginLeft: 12 }}>
                  {new Date(year.startDate).toLocaleDateString('en-IN')} – {new Date(year.endDate).toLocaleDateString('en-IN')}
                </span>
              </div>
              <span style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: year.isActive ? 'rgba(16,185,129,0.2)' : 'rgba(100,116,139,0.2)',
                color: year.isActive ? '#34d399' : '#94a3b8',
              }}>
                {year.isActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
              {(year as any).attendanceMode && (
                <span style={{
                  padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, marginLeft: 8,
                  background: (year as any).attendanceMode === 'per_period' ? 'rgba(59,130,246,0.2)' : 'rgba(245,158,11,0.2)',
                  color: (year as any).attendanceMode === 'per_period' ? '#60a5fa' : '#fbbf24',
                }}>
                  {(year as any).attendanceMode === 'per_period' ? '⏰ Per Period' : '📋 Per Day'}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
