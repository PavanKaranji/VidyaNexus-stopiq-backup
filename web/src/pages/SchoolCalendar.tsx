import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { notifyToast } from '../components/Toast';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getSchoolCalendarEntries,
  saveSchoolCalendarEntry,
  type SchoolCalendarEntryRecord,
  type SchoolCalendarEntryType,
} from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';

const PREDEFINED_EVENTS = [
  'Annual Day',
  'Sports Day',
  'Science Exhibition',
  'Cultural Fest',
  'Parent Meeting',
  'Cook Without Fire',
  'Field Trip',
];

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  borderRadius: 18,
  padding: 20,
  border: '1px solid rgba(99, 102, 241, 0.16)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.18)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.65)',
  color: '#f8fafc',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
};

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function addMonths(date: Date, months: number) {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

function isoDate(date: Date) {
  return date.toISOString().split('T')[0];
}

function monthGridDays(month: Date) {
  const firstDay = startOfMonth(month);
  const lastDay = endOfMonth(month);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - firstDay.getDay());
  const end = new Date(lastDay);
  end.setDate(lastDay.getDate() + (6 - lastDay.getDay()));

  const days: Date[] = [];
  for (let cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
    days.push(new Date(cursor));
  }
  return days;
}

function badgeColors(type: SchoolCalendarEntryType) {
  switch (type) {
    case 'holiday':
      return {
        bg: 'rgba(6,182,212,0.16)',
        border: 'rgba(6,182,212,0.28)',
        text: '#67e8f9',
      };
    default:
      return {
        bg: 'rgba(168,85,247,0.16)',
        border: 'rgba(168,85,247,0.28)',
        text: '#d8b4fe',
      };
  }
}

function typeLabel(type: SchoolCalendarEntryType) {
  if (type === 'holiday') return 'Holiday';
  return 'School Event';
}

function sortCalendarEntries(entries: SchoolCalendarEntryRecord[]) {
  return [...entries].sort((left, right) =>
    left.date.localeCompare(right.date) ||
    left.type.localeCompare(right.type) ||
    left.title.localeCompare(right.title),
  );
}

export default function SchoolCalendar() {
  const { user } = useAuthContext();
  const [entries, setEntries] = useState<SchoolCalendarEntryRecord[]>([]);
  const [expandedEntryIds, setExpandedEntryIds] = useState<Record<string, boolean>>({});
  const [selectedMonth, setSelectedMonth] = useState(startOfMonth(new Date()));
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    type: 'event' as SchoolCalendarEntryType,
    date: isoDate(new Date()),
    description: '',
  });

  const loadData = useCallback(async (options?: { silent?: boolean }) => {
    if (!user?.branchId) {
      setEntries([]);
      setLoading(false);
      return;
    }

    if (!options?.silent) {
      setLoading(true);
    }
    try {
      const rangeStart = isoDate(monthGridDays(selectedMonth)[0]);
      const rangeEnd = isoDate(monthGridDays(selectedMonth).slice(-1)[0]);
      const calendarData = await getSchoolCalendarEntries({
        branchId: user.branchId,
        startDate: rangeStart,
        endDate: rangeEnd,
      });
      setEntries(sortCalendarEntries(calendarData.entries));
    } catch (error) {
      console.error(error);
      notifyToast({ message: 'Could not load the school calendar.', type: 'error' });
    } finally {
      if (!options?.silent) {
        setLoading(false);
      }
    }
  }, [selectedMonth, user?.branchId]);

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

  const monthLabel = selectedMonth.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const gridDays = useMemo(() => monthGridDays(selectedMonth), [selectedMonth]);
  const entriesByDate = useMemo(() => {
    const grouped = new Map<string, SchoolCalendarEntryRecord[]>();
    for (const entry of entries) {
      const existing = grouped.get(entry.date) ?? [];
      existing.push(entry);
      grouped.set(entry.date, existing);
    }
    for (const dayEntries of grouped.values()) {
      dayEntries.sort((left, right) => left.title.localeCompare(right.title));
    }
    return grouped;
  }, [entries]);

  const visibleListEntries = useMemo(
    () =>
      [...entries].sort((left, right) =>
        new Date(left.date).getTime() - new Date(right.date).getTime() || left.title.localeCompare(right.title)
      ),
    [entries]
  );

  const stats = useMemo(() => {
    const holidayCount = entries.filter((entry) => entry.type === 'holiday').length;
    const eventCount = entries.filter((entry) => entry.type === 'event').length;
    return { holidayCount, eventCount };
  }, [entries]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.branchId) return;

    const title = form.title.trim();
    if (!title) {
      notifyToast({ message: 'Title is required for every calendar entry.', type: 'warning' });
      return;
    }
    if (!form.date) {
      notifyToast({ message: 'Date is required for every calendar entry.', type: 'warning' });
      return;
    }

    const duplicate = entries.some((entryItem) =>
      entryItem.date === form.date &&
      entryItem.type === form.type &&
      entryItem.title.trim().toLowerCase() === title.toLowerCase()
    );
    if (duplicate) {
      notifyToast({ message: 'A matching calendar entry already exists for the selected date.', type: 'warning' });
      return;
    }

    setSaving(true);
    try {
      const result = await saveSchoolCalendarEntry({
        branchId: user.branchId,
        title,
        type: form.type,
        date: form.date,
        description: form.description.trim(),
        applicableTo: 'all',
        classId: null,
        grade: null,
      });
      setEntries((current) => sortCalendarEntries([
        ...current.filter((entryItem) => entryItem.id !== result.entry.id),
        result.entry,
      ]));
      setExpandedEntryIds((current) => ({
        ...current,
        [result.entry.id]: false,
      }));
      setForm({
        title: '',
        type: 'event',
        date: form.date,
        description: '',
      });
      notifySetupChanged();
      void loadData({ silent: true });
      notifyToast({ message: 'School calendar updated successfully.', type: 'success' });
    } catch (error) {
      console.error(error);
      notifyToast({
        message: error instanceof Error ? error.message : 'Could not save the school calendar entry.',
        type: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>School Calendar</h1>
          <p style={{ margin: '6px 0 0', color: '#475569', fontSize: 13, fontWeight: 600 }}>
            Centralize holidays and school events in one operations-friendly calendar. Entries are saved through Firebase Data Connect.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {([
            { value: 'month', label: 'Monthly View' },
            { value: 'list', label: 'List View' },
          ] as const).map((option) => (
            <button
              key={option.value}
              onClick={() => setViewMode(option.value)}
              style={{
                border: '1px solid rgba(148,163,184,0.22)',
                borderRadius: 12,
                padding: '10px 14px',
                background: viewMode === option.value ? 'rgba(37,99,235,0.2)' : 'rgba(15,23,42,0.6)',
                color: viewMode === option.value ? '#bfdbfe' : '#cbd5e1',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        {[
          { label: 'This month', value: entries.length, tone: '#60a5fa' },
          { label: 'Holidays', value: stats.holidayCount, tone: '#67e8f9' },
          { label: 'School Events', value: stats.eventCount, tone: '#d8b4fe' },
        ].map((item) => (
          <div key={item.label} style={cardStyle}>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>{item.label}</p>
            <p style={{ margin: '8px 0 0', color: item.tone, fontSize: 30, fontWeight: 900 }}>{item.value}</p>
          </div>
        ))}
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 20 }}>
        <form onSubmit={handleSubmit} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ color: '#f8fafc', margin: 0, fontSize: 18 }}>Add Calendar Entry</h2>
              <p style={{ color: '#cbd5e1', margin: '6px 0 0', fontSize: 12 }}>
                Add holidays and school events here. Saved entries appear immediately in the calendar and dashboard feeds.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {PREDEFINED_EVENTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setForm((current) => ({ ...current, title: preset, type: 'event' }))}
                style={{
                  borderRadius: 999,
                  border: '1px solid rgba(148,163,184,0.22)',
                  background: 'rgba(15,23,42,0.65)',
                  color: '#cbd5e1',
                  padding: '7px 12px',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {preset}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 14, marginBottom: 14 }}>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Title</label>
              <input
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                placeholder="Annual Day"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Type</label>
              <select
                value={form.type}
                onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as SchoolCalendarEntryType }))}
                style={inputStyle}
              >
                <option value="holiday">Holiday</option>
                <option value="event">School Event</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Description</label>
            <textarea
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              rows={3}
              placeholder="Add important details for staff and parents"
              style={{ ...inputStyle, minHeight: 92, resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            style={{
              border: 'none',
              borderRadius: 12,
              padding: '11px 18px',
              background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            {saving ? 'Saving...' : 'Save Calendar Entry'}
          </button>
        </form>

        <section style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h2 style={{ color: '#f8fafc', margin: 0, fontSize: 18 }}>{monthLabel}</h2>
              <p style={{ color: '#cbd5e1', margin: '6px 0 0', fontSize: 12 }}>
                Dashboard cards read from the upcoming school calendar window.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => setSelectedMonth((current) => addMonths(current, -1))}
                style={{
                  border: '1px solid rgba(148,163,184,0.22)',
                  borderRadius: 10,
                  padding: '8px 12px',
                  background: 'rgba(15,23,42,0.6)',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                }}
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setSelectedMonth((current) => addMonths(current, 1))}
                style={{
                  border: '1px solid rgba(148,163,184,0.22)',
                  borderRadius: 10,
                  padding: '8px 12px',
                  background: 'rgba(15,23,42,0.6)',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                }}
              >
                Next
              </button>
            </div>
          </div>

          {loading ? (
            <>
              <LoadingOverlay visible={loading} message="Loading calendar…" hint="Fetching holidays, events, and activities." />
              <p style={{ color: '#94a3b8', margin: 0 }}>Loading calendar...</p>
            </>
          ) : viewMode === 'month' ? (
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 8 }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((label) => (
                  <div key={label} style={{ color: '#64748b', fontSize: 12, fontWeight: 800, textAlign: 'center' }}>{label}</div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 8 }}>
                {gridDays.map((day) => {
                  const dayKey = isoDate(day);
                  const dayEntries = entriesByDate.get(dayKey) ?? [];
                  const isCurrentMonth = day.getMonth() === selectedMonth.getMonth();
                  return (
                    <div
                      key={dayKey}
                      style={{
                        minHeight: 122,
                        padding: 10,
                        borderRadius: 14,
                        border: '1px solid rgba(148,163,184,0.12)',
                        background: isCurrentMonth ? 'rgba(15,23,42,0.45)' : 'rgba(15,23,42,0.18)',
                        opacity: isCurrentMonth ? 1 : 0.55,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ color: '#f8fafc', fontSize: 13, fontWeight: 800 }}>{day.getDate()}</span>
                        {dayEntries.length > 0 && (
                          <span style={{ color: '#cbd5e1', fontSize: 11, fontWeight: 700 }}>{dayEntries.length}</span>
                        )}
                      </div>
                      <div style={{ display: 'grid', gap: 6 }}>
                        {dayEntries.slice(0, 3).map((entry) => {
                          const colors = badgeColors(entry.type);
                          return (
                            <div
                              key={entry.id}
                              style={{
                                borderRadius: 10,
                                padding: '6px 8px',
                                background: colors.bg,
                                border: `1px solid ${colors.border}`,
                              }}
                            >
                              <div style={{ color: colors.text, fontSize: 10, fontWeight: 800, textTransform: 'uppercase' }}>
                                {typeLabel(entry.type)}
                              </div>
                              <div style={{ color: '#e2e8f0', fontSize: 11, fontWeight: 700, marginTop: 2 }}>
                                {entry.title}
                              </div>
                            </div>
                          );
                        })}
                        {dayEntries.length > 3 && (
                          <div style={{ color: '#cbd5e1', fontSize: 11, fontWeight: 700 }}>+{dayEntries.length - 3} more</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {visibleListEntries.length === 0 ? (
                <p style={{ color: '#64748b', margin: 0 }}>No calendar entries for this month yet.</p>
              ) : visibleListEntries.map((entry) => {
                const colors = badgeColors(entry.type);
                const isExpanded = Boolean(expandedEntryIds[entry.id]);
                return (
                  <div key={entry.id} style={{
                    borderRadius: 14,
                    padding: 16,
                    background: 'rgba(15,23,42,0.45)',
                    border: '1px solid rgba(148,163,184,0.14)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                      <div>
                        <p style={{ margin: 0, color: '#f8fafc', fontSize: 15, fontWeight: 900 }}>{entry.title}</p>
                        <p style={{ margin: '6px 0 0', color: '#cbd5e1', fontSize: 12, fontWeight: 600 }}>
                          {new Date(entry.date).toLocaleDateString('en-IN', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: colors.bg,
                          border: `1px solid ${colors.border}`,
                          color: colors.text,
                          fontSize: 11,
                          fontWeight: 800,
                        }}>
                          {typeLabel(entry.type)}
                        </span>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: 'rgba(148,163,184,0.12)',
                          color: '#cbd5e1',
                          fontSize: 11,
                          fontWeight: 800,
                        }}>
                          {entry.scopeLabel}
                        </span>
                      </div>
                    </div>
                    {entry.description && (
                      <div style={{ marginTop: 10 }}>
                        <p
                          style={{
                            margin: 0,
                            color: '#e2e8f0',
                            fontSize: 13,
                            lineHeight: 1.55,
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: isExpanded ? 'unset' : 3,
                            overflow: 'hidden',
                          }}
                        >
                          {entry.description}
                        </p>
                        {entry.description.length > 120 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedEntryIds((current) => ({
                                ...current,
                                [entry.id]: !isExpanded,
                              }))
                            }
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
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
