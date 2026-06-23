import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  getPrincipalSetup,
  getBranchStudents,
  getAcademicFeeEntries,
  createAcademicFeeEntry,
  updateAcademicFeeEntryStatus,
} from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  backdropFilter: 'blur(10px)',
  borderRadius: 18,
  padding: 20,
  border: '1px solid rgba(99, 102, 241, 0.16)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.18)',
};

const badgeStyle = (status: string): React.CSSProperties => {
  const colors: Record<string, { bg: string; color: string }> = {
    pending: { bg: 'rgba(245, 158, 11, 0.18)', color: '#fbbf24' },
    partially_paid: { bg: 'rgba(250, 204, 21, 0.18)', color: '#fde68a' },
    paid: { bg: 'rgba(59, 130, 246, 0.18)', color: '#60a5fa' },
    closed: { bg: 'rgba(34, 197, 94, 0.18)', color: '#4ade80' },
  };
  const c = colors[status.toLowerCase()] ?? colors.pending;
  return {
    display: 'inline-block',
    padding: '3px 12px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
    background: c.bg,
    color: c.color,
    textTransform: 'uppercase' as const,
  };
};

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 8,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13,
  outline: 'none', boxSizing: 'border-box',
};

type FeeEntry = {
  id: string;
  studentId: string;
  classId?: string | null;
  name: string;
  amount: number;
  dueDate: string;
  status: string;
  paidDate?: string | null;
  closedAt?: string | null;
  statusNote?: string | null;
  student?: { id: string; name: string; admissionNumber?: string | null; schoolClass?: { grade: number; section: string } | null } | null;
};

type AcademicYear = { id: string; name: string; isActive: boolean };
type SchoolClass = { id: string; grade: number; section: string; academicYearId: string };
type Student = { id: string; name: string; classId: string; admissionNumber?: string | null };

export default function AcademicFeeReminder() {
  const { user } = useAuthContext();
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [entries, setEntries] = useState<FeeEntry[]>([]);
  const [closeRequiresPaid, setCloseRequiresPaid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');

  const [form, setForm] = useState({
    name: '', amount: '', dueDate: '', targetType: 'class' as 'class' | 'student',
    classId: '', studentId: '',
  });

  const activeYear = years.find((y) => y.isActive);
  const filteredClasses = activeYear ? classes.filter((c) => c.academicYearId === activeYear.id) : [];
  const filteredStudents = form.classId ? students.filter((s) => s.classId === form.classId) : students;

  const displayEntries = entries
    .filter((e) => {
      if (statusFilter !== 'all' && e.status.toLowerCase() !== statusFilter) return false;
      if (classFilter !== 'all' && e.classId !== classFilter) return false;
      return true;
    })
    .sort((left, right) => {
      const rank = { pending: 0, partially_paid: 1, paid: 2, closed: 3 } as const;
      const leftRank = rank[left.status.toLowerCase() as keyof typeof rank] ?? 99;
      const rightRank = rank[right.status.toLowerCase() as keyof typeof rank] ?? 99;
      if (leftRank !== rightRank) return leftRank - rightRank;
      return new Date(left.dueDate).getTime() - new Date(right.dueDate).getTime();
    });

  const isOverdue = (entry: FeeEntry): boolean => {
    if (entry.status.toLowerCase() !== 'pending') return false;
    return new Date(entry.dueDate) < new Date(new Date().toISOString().split('T')[0]);
  };

  const loadWorkspace = useCallback(async (options?: { silent?: boolean }) => {
    if (!user?.branchId) {
      setLoading(false);
      return;
    }
    if (!options?.silent) setLoading(true);
    try {
      const [setup, studentData] = await Promise.all([
        getPrincipalSetup(user.branchId),
        getBranchStudents(user.branchId, undefined, 1000),
      ]);
      const ay = (setup.academicYears ?? []) as AcademicYear[];
      setYears(ay);
      setClasses((setup.classes ?? []) as SchoolClass[]);
      setCloseRequiresPaid(Boolean((setup.branchFeeSettings ?? [])[0]?.closeRequiresPaid));
      setStudents((studentData.students ?? []).map((s: any) => ({
        id: s.id, name: s.name, classId: s.classId,
        admissionNumber: s.admissionNumber,
      })));
      const active = ay.find((y) => y.isActive);
      if (active) {
        const feeData = await getAcademicFeeEntries(user.branchId!, active.id);
        setEntries(feeData.academicFeeEntries as FeeEntry[]);
      } else {
        setEntries([]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      if (!options?.silent) setLoading(false);
    }
  }, [user?.branchId]);

  useEffect(() => {
    void loadWorkspace();
  }, [loadWorkspace]);

  useSetupRefresh(() => {
    void loadWorkspace({ silent: true });
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.branchId || !user?.organizationId || !activeYear) return;
    const amount = parseFloat(form.amount);
    if (!form.name.trim() || isNaN(amount) || amount <= 0 || !form.dueDate) {
      setMessage('Fee name, valid amount, and due date are required.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const targetStudents: { id: string; classId: string }[] = [];
      if (form.targetType === 'student' && form.studentId) {
        const student = students.find((s) => s.id === form.studentId);
        if (student) targetStudents.push({ id: student.id, classId: student.classId });
      } else if (form.targetType === 'class' && form.classId) {
        targetStudents.push(...students.filter((s) => s.classId === form.classId).map((s) => ({ id: s.id, classId: s.classId })));
      }
      if (targetStudents.length === 0) {
        setMessage('No students found for the selected target.');
        setSaving(false);
        return;
      }

      const existingKeys = new Set(
        entries.map((entry) => `${entry.studentId}:${entry.name.trim().toLowerCase()}`)
      );
      let created = 0;
      let skipped = 0;
      for (const target of targetStudents) {
        const dedupeKey = `${target.id}:${form.name.trim().toLowerCase()}`;
        if (existingKeys.has(dedupeKey)) {
          skipped++;
          continue;
        }
        await createAcademicFeeEntry({
          organizationId: user.organizationId,
          branchId: user.branchId,
          academicYearId: activeYear.id,
          studentId: target.id,
          classId: target.classId,
          name: form.name.trim(),
          amount,
          dueDate: form.dueDate,
          createdBy: user.id ?? '',
        });
        existingKeys.add(dedupeKey);
        created++;
      }

      setMessage(`Created ${created} fee entries.${skipped > 0 ? ` ${skipped} duplicates skipped.` : ''}`);
      setShowForm(false);
      setForm({ name: '', amount: '', dueDate: '', targetType: 'class', classId: '', studentId: '' });

      const feeData = await getAcademicFeeEntries(user.branchId!, activeYear.id);
      setEntries(feeData.academicFeeEntries as FeeEntry[]);
      notifySetupChanged();
    } catch (e: any) {
      setMessage(e?.message ?? 'Failed to create fee entries.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusUpdate = async (entryId: string, newStatus: 'paid' | 'closed') => {
    const currentEntry = entries.find((entry) => entry.id === entryId);
    if (!currentEntry) return;
    if (newStatus === 'closed' && closeRequiresPaid && currentEntry.status !== 'paid') {
      setMessage('This branch requires a fee to be marked paid before it can be closed.');
      return;
    }

    setSaving(true);
    try {
      const paidDate = newStatus === 'paid'
        ? new Date().toISOString().split('T')[0]
        : currentEntry.paidDate ?? null;
      const closedAt = newStatus === 'closed'
        ? new Date().toISOString()
        : currentEntry.closedAt ?? null;
      await updateAcademicFeeEntryStatus({
        academicFeeEntryId: entryId,
        status: newStatus,
        paidDate,
        closedAt,
        statusNote:
          newStatus === 'paid'
            ? 'Marked paid. Reminder closes automatically.'
            : 'Closed manually after fee verification.',
      });
      setEntries((prev) => prev.map((entry) => entry.id === entryId
        ? {
            ...entry,
            status: newStatus,
            paidDate,
            closedAt,
            statusNote:
              newStatus === 'paid'
                ? 'Marked paid. Reminder closes automatically.'
                : 'Closed manually after fee verification.',
          }
        : entry));
      setMessage(
        newStatus === 'paid'
          ? 'Fee entry marked paid. Parent reminder is now closed.'
          : 'Fee entry closed. It will drop from the active parent dashboard after the next refresh.'
      );
      notifySetupChanged();
    } catch (e: any) {
      setMessage(e?.message ?? 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const canAccess = user?.role === 'principal' || user?.role === 'accountant' || user?.role === 'platform_admin';
  if (!canAccess) {
    return (
      <div style={cardStyle}>
        <p style={{ color: '#fde68a', margin: 0 }}>Only Principal and Accountant roles can manage fee reminders.</p>
      </div>
    );
  }

  const pendingCount = entries.filter((e) => e.status === 'pending').length;
  const partiallyPaidCount = entries.filter((e) => e.status === 'partially_paid').length;
  const paidCount = entries.filter((e) => e.status === 'paid').length;
  const closedCount = entries.filter((e) => e.status === 'closed').length;
  const overdueCount = entries.filter(isOverdue).length;

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <LoadingOverlay visible={loading} message="Loading fee reminders…" hint="Fetching student fee entries and statuses." />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Academic Fee Reminders</h1>
          <p style={{ margin: '6px 0 0', color: '#475569', fontSize: 13, fontWeight: 600 }}>
            Track fee dues and send reminders — works even for offline payment schools.
          </p>
        </div>
        {activeYear && (
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              border: 'none', borderRadius: 12, cursor: 'pointer',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#fff', padding: '10px 20px', fontWeight: 700, fontSize: 13,
            }}
          >
            {showForm ? 'Cancel' : '+ Create Fee Entry'}
          </button>
        )}
      </div>

      {message && <div style={{ ...cardStyle, color: '#fde68a', borderColor: 'rgba(245,158,11,0.35)' }}>{message}</div>}

      <div style={{ ...cardStyle, display: 'grid', gap: 8 }}>
        <p style={{ margin: 0, color: '#f8fafc', fontSize: 14, fontWeight: 700 }}>
          Reminder lifecycle
        </p>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: 12, lineHeight: 1.5 }}>
          Reminder visibility now follows the fee state. Pending and partially paid entries stay active, and fully paid entries close the reminder automatically.
        </p>
        <p style={{ margin: 0, color: closeRequiresPaid ? '#fde68a' : '#94a3b8', fontSize: 12 }}>
          {closeRequiresPaid
            ? 'Strict closure is enabled: fee entries must be marked paid before they can be closed.'
            : 'Manual closure is flexible: accountants can close an entry directly when required.'}
        </p>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {[
          { label: 'Pending', value: pendingCount, color: '#fbbf24', bg: 'rgba(245,158,11,0.1)' },
          { label: 'Partial', value: partiallyPaidCount, color: '#fde68a', bg: 'rgba(250,204,21,0.1)' },
          { label: 'Overdue', value: overdueCount, color: '#f87171', bg: 'rgba(239,68,68,0.1)' },
          { label: 'Paid', value: paidCount, color: '#60a5fa', bg: 'rgba(59,130,246,0.1)' },
          { label: 'Closed', value: closedCount, color: '#4ade80', bg: 'rgba(34,197,94,0.1)' },
        ].map((stat) => (
          <div key={stat.label} style={{ ...cardStyle, background: stat.bg, textAlign: 'center' as const }}>
            <p style={{ margin: 0, color: stat.color, fontSize: 28, fontWeight: 800 }}>{stat.value}</p>
            <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 12, fontWeight: 600 }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Create Form */}
      {showForm && activeYear && (
        <form onSubmit={handleSubmit} style={cardStyle}>
          <p style={{ color: '#bfdbfe', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>
            New Fee Entry for {activeYear.name}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Fee Name</label>
              <input
                type="text" required placeholder='e.g. "Tuition Fee Term 1"'
                value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Amount (₹)</label>
              <input
                type="number" required min="1" step="0.01"
                value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Due Date</label>
              <input
                type="date" required
                value={form.dueDate} onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Target</label>
              <select
                value={form.targetType}
                onChange={(e) => setForm((p) => ({ ...p, targetType: e.target.value as 'class' | 'student' }))}
                style={inputStyle}
              >
                <option value="class">Entire Class</option>
                <option value="student">Specific Student</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Class</label>
              <select
                value={form.classId}
                onChange={(e) => setForm((p) => ({ ...p, classId: e.target.value, studentId: '' }))}
                style={inputStyle}
                required
              >
                <option value="">Select class…</option>
                {filteredClasses.sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section)).map((c) => (
                  <option key={c.id} value={c.id}>Grade {c.grade}-{c.section}</option>
                ))}
              </select>
            </div>
            {form.targetType === 'student' && (
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginBottom: 4 }}>Student</label>
                <select
                  value={form.studentId}
                  onChange={(e) => setForm((p) => ({ ...p, studentId: e.target.value }))}
                  style={inputStyle}
                  required
                >
                  <option value="">Select student…</option>
                  {filteredStudents.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} {s.admissionNumber ? `(${s.admissionNumber})` : ''}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <button
            type="submit" disabled={saving}
            style={{
              marginTop: 16, border: 'none', borderRadius: 12, cursor: 'pointer',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: '#fff', padding: '10px 24px', fontWeight: 700, fontSize: 13,
            }}
          >
            {saving ? 'Creating…' : `Create Fee Entry${form.targetType === 'class' ? ' for All Students' : ''}`}
          </button>
        </form>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ color: '#94a3b8', fontSize: 12, fontWeight: 600 }}>Filter:</span>
        {['all', 'pending', 'partially_paid', 'paid', 'closed'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            style={{
              border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600,
              padding: '6px 14px',
              background: statusFilter === s ? 'rgba(99,102,241,0.3)' : 'rgba(100,116,139,0.16)',
              color: statusFilter === s ? '#c4b5fd' : '#94a3b8',
            }}
          >
            {s === 'all' ? 'All' : s.replace('_', ' ').replace(/\b\w/g, (part) => part.toUpperCase())}
          </button>
        ))}
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          style={{ ...inputStyle, width: 'auto', minWidth: 140 }}
        >
          <option value="all">All Classes</option>
          {filteredClasses.sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section)).map((c) => (
            <option key={c.id} value={c.id}>Grade {c.grade}-{c.section}</option>
          ))}
        </select>
      </div>

      {/* Entries List */}
      {!loading && displayEntries.length === 0 ? (
        <div style={cardStyle}><p style={{ color: '#64748b', margin: 0 }}>No fee entries found for the selected filters.</p></div>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          {displayEntries.map((entry) => (
            <div
              key={entry.id}
              style={{
                ...cardStyle,
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                alignItems: 'center',
                gap: 12,
                borderColor: isOverdue(entry) ? 'rgba(239,68,68,0.4)' : undefined,
                background: isOverdue(entry) ? 'rgba(239,68,68,0.04)' : undefined,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ color: '#f1f5f9', fontSize: 15, fontWeight: 700 }}>{entry.name}</span>
                  <span style={badgeStyle(entry.status)}>{entry.status}</span>
                  {isOverdue(entry) && (
                    <span style={{ ...badgeStyle('pending'), background: 'rgba(239,68,68,0.18)', color: '#f87171' }}>OVERDUE</span>
                  )}
                </div>
                <div style={{ marginTop: 6, display: 'flex', gap: 16, flexWrap: 'wrap', color: '#94a3b8', fontSize: 12 }}>
                  <span>₹{entry.amount.toFixed(0)}</span>
                  <span>Due: {new Date(entry.dueDate).toLocaleDateString('en-IN')}</span>
                  {entry.paidDate && <span>Paid: {new Date(entry.paidDate).toLocaleDateString('en-IN')}</span>}
                  {entry.student && (
                    <span>
                      {entry.student.name}
                      {entry.student.schoolClass && ` • ${entry.student.schoolClass.grade}-${entry.student.schoolClass.section}`}
                    </span>
                  )}
                </div>
                {entry.statusNote && (
                  <p style={{ margin: '8px 0 0', color: '#cbd5e1', fontSize: 12 }}>
                    {entry.statusNote}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {entry.status === 'pending' && (
                  <button
                    onClick={() => handleStatusUpdate(entry.id, 'paid')}
                    disabled={saving}
                    style={{
                      border: 'none', borderRadius: 8, cursor: 'pointer',
                      background: 'rgba(59,130,246,0.2)', color: '#60a5fa',
                      padding: '6px 14px', fontSize: 11, fontWeight: 700,
                    }}
                  >
                    Mark Paid
                  </button>
                )}
                {(entry.status === 'pending' || entry.status === 'paid') && (
                  <button
                    onClick={() => handleStatusUpdate(entry.id, 'closed')}
                    disabled={saving || (closeRequiresPaid && entry.status !== 'paid')}
                    style={{
                      border: 'none', borderRadius: 8, cursor: 'pointer',
                      background: 'rgba(34,197,94,0.2)', color: '#4ade80',
                      padding: '6px 14px', fontSize: 11, fontWeight: 700,
                      opacity: closeRequiresPaid && entry.status !== 'paid' ? 0.55 : 1,
                    }}
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
