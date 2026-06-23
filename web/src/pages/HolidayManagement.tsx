import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import { notifyToast } from '../components/Toast';
import {
  getPrincipalSetup,
  addHoliday,
  createEvent,
  getSchoolSetupProgress,
  type EventRecord,
  type HolidayRecord,
  type SetupProgressData,
} from '../services/dataconnect';
import { isSetupStepUnlocked } from '../services/setupProgress';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';
import { HolidayBulkUploadSection } from './BulkUploadCenter';

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)',
  borderRadius: 16, padding: 24,
  border: '1px solid rgba(99, 102, 241, 0.15)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
};

function sortCalendarEntries<T extends {
  id: string;
  title: string;
  date: string;
  description?: string | null;
  type: 'holiday' | 'event';
}>(entries: T[]) {
  return [...entries].sort(
    (left, right) =>
      left.date.localeCompare(right.date) || left.title.localeCompare(right.title),
  );
}

export default function HolidayManagement() {
  const { user } = useAuthContext();
  const [holidays, setHolidays] = useState<HolidayRecord[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [expandedEntryIds, setExpandedEntryIds] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [entryType, setEntryType] = useState<'holiday' | 'event'>('holiday');
  const [form, setForm] = useState({ title: '', date: '', description: '' });
  const [progress, setProgress] = useState<SetupProgressData | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const loadData = useCallback(async (options?: { silent?: boolean }) => {
    if (!user?.branchId) {
      setHolidays([]);
      setEvents([]);
      setProgress(null);
      setErrorMessage('');
      setLoading(false);
      return;
    }
    if (!options?.silent) {
      setLoading(true);
    }
    try {
      const [data, progressData] = await Promise.all([
        getPrincipalSetup(user.branchId),
        getSchoolSetupProgress(user.branchId),
      ]);
      setHolidays(data.holidays);
      setEvents(data.events);
      setProgress(progressData);
      setErrorMessage('');
    } catch (e) {
      console.error(e);
      const offline = typeof navigator !== 'undefined' && !navigator.onLine;
      const message = offline
        ? 'No internet connection. Reconnect to load holidays and school events.'
        : 'Could not load school calendar entries. Please try again.';
      setErrorMessage(message);
      notifyToast({ message, type: 'error' });
    }
    finally {
      if (!options?.silent) {
        setLoading(false);
      }
    }
  }, [user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData({ silent: true });
  });

  useEffect(() => {
    const handleFocus = () => {
      void loadData({ silent: true });
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [loadData]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.branchId) return;
    const title = form.title.trim();
    const description = form.description.trim();
    if (!title || !form.date) {
      notifyToast({ message: 'Title and date are required.', type: 'warning' });
      return;
    }
    const duplicateHoliday = entryType === 'holiday' && holidays.some((holiday) => holiday.date === form.date);
    if (duplicateHoliday) {
      notifyToast({
        message: `A holiday already exists on ${form.date}. Each branch can have only one holiday record per date.`,
        type: 'warning',
      });
      return;
    }
    const duplicateEvent = entryType === 'event' && events.some((schoolEvent) =>
      schoolEvent.eventDate === form.date &&
      schoolEvent.title.trim().toLowerCase() === title.toLowerCase()
    );
    if (duplicateEvent) {
      notifyToast({ message: 'A matching school event already exists on this date.', type: 'warning' });
      return;
    }
    setSaving(true);
    try {
      if (entryType === 'holiday') {
        await addHoliday(user.branchId, title, form.date, description);
        const pendingHoliday = {
          id: `pending-holiday-${form.date}-${title}`,
          title,
          date: form.date,
          description,
        } as HolidayRecord;
        setHolidays((current) =>
          [...current, pendingHoliday].sort(
            (left, right) =>
              left.date.localeCompare(right.date) ||
              left.title.localeCompare(right.title),
          ),
        );
      } else {
        await createEvent({
          branchId: user.branchId,
          title,
          eventDate: form.date,
          description,
        });
        const pendingEvent = {
          id: `pending-event-${form.date}-${title}`,
          title,
          eventDate: form.date,
          description,
        } as EventRecord;
        setEvents((current) =>
          [...current, pendingEvent].sort(
            (left, right) =>
              left.eventDate.localeCompare(right.eventDate) ||
              left.title.localeCompare(right.title),
          ),
        );
      }
      setShowForm(false);
      setForm({ title: '', date: '', description: '' });
      notifySetupChanged();
      void loadData({ silent: true });
      notifyToast({
        message: entryType === 'holiday' ? 'Holiday added to the school calendar.' : 'School event added to the calendar.',
        type: 'success',
      });
    } catch (e) {
      console.error(e);
      notifyToast({
        message: entryType === 'holiday'
          ? 'Could not add holiday. Please check for duplicate date and try again.'
          : 'Could not add school event. Please try again.',
        type: 'error',
      });
    }
    finally { setSaving(false); }
  };
  const locked = !isSetupStepUnlocked(progress, 'holidays', user?.role);
  const calendarEntries = [
    ...holidays.map((holiday) => ({
      id: holiday.id,
      title: holiday.title,
      date: holiday.date,
      description: holiday.description,
      type: 'holiday' as const,
    })),
    ...events.map((schoolEvent) => ({
      id: schoolEvent.id,
      title: schoolEvent.title,
      date: schoolEvent.eventDate,
      description: schoolEvent.description,
      type: 'event' as const,
    })),
  ].sort((left, right) => left.date.localeCompare(right.date) || left.title.localeCompare(right.title));
  const visibleCalendarEntries = useMemo(() => sortCalendarEntries(calendarEntries), [calendarEntries]);

  return (
    <div>
      <LoadingOverlay visible={loading} message="Loading holidays…" hint="Fetching holiday calendar entries." />
      {errorMessage && (
        <div style={{
          marginBottom: 16,
          padding: '12px 16px',
          borderRadius: 12,
          border: '1px solid rgba(248,113,113,0.28)',
          background: 'rgba(127,29,29,0.12)',
          color: '#fecaca',
          fontSize: 13,
          fontWeight: 600,
        }}>
          {errorMessage}
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
        <div style={{ flex: '1 1 320px', minWidth: 0 }}>
          <h1 style={{ fontSize: 24, lineHeight: 1.2, fontWeight: 800, color: '#1e293b', margin: 0, wordBreak: 'break-word' }}>School Calendar Planner</h1>
          <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
            {holidays.length} holidays and {events.length} school events configured
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {(['holiday', 'event'] as const).map((type) => (
            <button
              key={type}
              onClick={() => {
                setEntryType(type);
                setShowForm(true);
              }}
              style={{
                padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
                background: type === 'holiday' ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'linear-gradient(135deg, #2563eb, #4f46e5)',
                color: '#fff', fontWeight: 600, fontSize: 13,
              }}
            >
              {type === 'holiday' ? '+ Add Holiday' : '+ Add School Event'}
            </button>
          ))}
          {showForm && (
            <button
              onClick={() => setShowForm(false)}
              style={{
                padding: '10px 20px', borderRadius: 10, border: '1px solid rgba(148,163,184,0.22)', cursor: 'pointer',
                background: 'rgba(15,23,42,0.6)', color: '#cbd5e1', fontWeight: 600, fontSize: 13,
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <HolidayBulkUploadSection onSaved={loadData} />
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ ...cardStyle, marginBottom: 24 }}>
          {locked && <p style={{ color: '#fde68a', fontSize: 13, marginTop: 0 }}>Timetable is not marked complete yet. You can still add holidays now and finish the timetable later.</p>}
          <h2 style={{ color: '#f8fafc', margin: '0 0 16px', fontSize: 18 }}>
            {entryType === 'holiday' ? 'Add Holiday' : 'Add School Event'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>
                {entryType === 'holiday' ? 'Holiday Name' : 'Event Name'}
              </label>
              <input value={form.title} onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))} required
                placeholder={entryType === 'holiday' ? 'Independence Day' : 'Annual Day'}
                style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm(p => ({ ...p, date: e.target.value }))} required
                style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Description</label>
            <input value={form.description} onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
              style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid rgba(148,163,184,0.2)', background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
          <button type="submit" disabled={saving} style={{
            marginTop: 16, padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: saving ? '#475569' : 'linear-gradient(135deg, #10b981, #059669)',
            color: '#fff', fontWeight: 600, fontSize: 13,
          }}>
            {saving ? 'Saving…' : entryType === 'holiday' ? 'Add Holiday' : 'Add School Event'}
          </button>
        </form>
      )}

      {!loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, alignItems: 'start' }}>
          {visibleCalendarEntries.length === 0 && (
            <div style={{ ...cardStyle, color: '#cbd5e1' }}>
              No school calendar entries added yet. Use “+ Add Holiday”, “+ Add School Event”, or bulk upload holidays to configure the school calendar.
            </div>
          )}
          {visibleCalendarEntries.map((entry) => {
            const entryKey = `${entry.type}-${entry.id}`;
            const isExpanded = Boolean(expandedEntryIds[entryKey]);
            const canExpand = (entry.description?.trim().length ?? 0) > 140;
            return (
            <div key={entryKey} style={{ ...cardStyle, minHeight: 220, display: 'flex', flexDirection: 'column', gap: 10, alignSelf: 'start' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                <p style={{ color: '#f8fafc', fontSize: 18, lineHeight: 1.35, fontWeight: 800, margin: 0, flex: 1 }}>{entry.title}</p>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: 999,
                  background: entry.type === 'holiday' ? 'rgba(6,182,212,0.16)' : 'rgba(168,85,247,0.16)',
                  color: entry.type === 'holiday' ? '#67e8f9' : '#d8b4fe',
                  fontSize: 11,
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                }}>
                  {entry.type === 'holiday' ? 'Holiday' : 'School Event'}
                </span>
              </div>
              <p style={{ color: '#d8b4fe', fontSize: 13, fontWeight: 700, margin: 0 }}>
                {new Date(entry.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              {entry.description && (
                <div>
                  <p style={{
                    color: '#e2e8f0',
                    fontSize: 13,
                    lineHeight: 1.65,
                    margin: 0,
                    display: '-webkit-box',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: isExpanded ? 'unset' : 3,
                    overflow: 'hidden',
                  }}>
                    {entry.description}
                  </p>
                  {canExpand && (
                    <button
                      type="button"
                      onClick={() => setExpandedEntryIds((current) => ({ ...current, [entryKey]: !isExpanded }))}
                      style={{
                        marginTop: 8,
                        border: 'none',
                        background: 'transparent',
                        color: '#93c5fd',
                        fontSize: 12,
                        fontWeight: 800,
                        padding: 0,
                        cursor: 'pointer',
                      }}
                    >
                      {isExpanded ? 'Show Less' : 'Read More'}
                    </button>
                  )}
                </div>
              )}
            </div>
          );})}
        </div>
      )}
    </div>
  );
}
