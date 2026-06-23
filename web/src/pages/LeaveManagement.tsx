import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  createLeaveRequest,
  createNotification,
  getLeaveWorkspace,
  recordLeaveAttendance,
  updateLeaveRequestStatus,
  type LeaveRequestRecord,
  type LeaveWorkspaceStudentRecord,
} from '../services/dataconnect';

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.7)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  padding: 24,
  border: '1px solid rgba(99, 102, 241, 0.15)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.22)',
  background: 'rgba(15,23,42,0.72)',
  color: '#f8fafc',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
};

type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

function dateRange(start: string, end: string) {
  const dates: string[] = [];
  const current = new Date(`${start}T00:00:00`);
  const last = new Date(`${end}T00:00:00`);

  while (current <= last) {
    dates.push(current.toISOString().slice(0, 10));
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  return aStart <= bEnd && bStart <= aEnd;
}

function classLabel(student?: LeaveRequestRecord['student'] | LeaveWorkspaceStudentRecord) {
  const schoolClass = student?.schoolClass;
  if (!schoolClass) return 'Unassigned';
  return `Grade ${schoolClass.grade}-${schoolClass.section}`;
}

function statusTone(status: string) {
  switch (status.toLowerCase()) {
    case 'approved':
      return { color: '#34d399', background: 'rgba(16,185,129,0.14)' };
    case 'rejected':
      return { color: '#f87171', background: 'rgba(239,68,68,0.14)' };
    default:
      return { color: '#fbbf24', background: 'rgba(245,158,11,0.14)' };
  }
}

export default function LeaveManagement() {
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [students, setStudents] = useState<LeaveWorkspaceStudentRecord[]>([]);
  const [requests, setRequests] = useState<LeaveRequestRecord[]>([]);
  const [form, setForm] = useState({
    studentId: '',
    fromDate: new Date().toISOString().slice(0, 10),
    toDate: new Date().toISOString().slice(0, 10),
    reason: '',
  });
  const [filters, setFilters] = useState({
    status: 'all' as StatusFilter,
    grade: 'all',
    classId: 'all',
  });
  const [actionComments, setActionComments] = useState<Record<string, string>>({});

  const isPrincipal = user?.role === 'principal' || user?.role === 'platform_admin';
  const isParent = user?.role === 'parent';
  const isTeacher = user?.role === 'teacher';
  const canUseLeave = Boolean(user && ['principal', 'platform_admin', 'teacher', 'parent'].includes(user.role));

  const loadData = async () => {
    if (!user?.branchId) return;
    setLoading(true);
    setMessage('');
    try {
      const workspace = await getLeaveWorkspace(user.branchId);
      setStudents(workspace.students ?? []);
      setRequests(workspace.leaveRequests ?? []);
    } catch (error) {
      console.error(error);
      setMessage('Could not load leave requests. Please refresh and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?.branchId]);

  useEffect(() => {
    if (!form.studentId && students.length > 0) {
      setForm((current) => ({ ...current, studentId: students[0].id }));
    }
  }, [form.studentId, students]);

  const classTeacherClassIds = useMemo(() => {
    const ids = new Set<string>();
    requests.forEach((request) => {
      const schoolClass = request.student?.schoolClass;
      if (schoolClass && schoolClass.classTeacherId === user?.id) ids.add(schoolClass.id);
    });
    return ids;
  }, [requests, user?.id]);

  const visibleRequests = useMemo(() => {
    return requests
      .filter((request) => {
        if (isPrincipal) return true;
        if (isParent) return request.requesterId === user?.id || request.student?.parentId === user?.id;
        if (isTeacher) return request.student?.schoolClass?.classTeacherId === user?.id || request.requesterId === user?.id;
        return false;
      })
      .filter((request) => filters.status === 'all' || request.status === filters.status)
      .filter((request) => filters.grade === 'all' || String(request.student?.schoolClass?.grade) === filters.grade)
      .filter((request) => filters.classId === 'all' || request.classId === filters.classId);
  }, [filters, isParent, isPrincipal, isTeacher, requests, user?.id]);

  const stats = useMemo(() => ({
    total: visibleRequests.length,
    pending: visibleRequests.filter((request) => request.status === 'pending').length,
    approved: visibleRequests.filter((request) => request.status === 'approved').length,
    rejected: visibleRequests.filter((request) => request.status === 'rejected').length,
  }), [visibleRequests]);

  const availableGrades = useMemo(() => {
    const grades = new Set<number>();
    requests.forEach((request) => {
      const grade = request.student?.schoolClass?.grade;
      if (grade) grades.add(grade);
    });
    return [...grades].sort((a, b) => a - b);
  }, [requests]);

  const availableClasses = useMemo(() => {
    const byId = new Map<string, { id: string; grade: number; section: string }>();
    requests.forEach((request) => {
      const schoolClass = request.student?.schoolClass;
      if (schoolClass) byId.set(schoolClass.id, schoolClass);
    });
    return [...byId.values()].sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section));
  }, [requests]);

  const canApprove = (request: LeaveRequestRecord) => {
    if (!user || request.status !== 'pending') return false;
    if (isPrincipal) return true;
    return isTeacher && request.student?.schoolClass?.classTeacherId === user.id;
  };

  const notifyTargets = async (userIds: string[], payload: Omit<Parameters<typeof createNotification>[0], 'userId'>) => {
    const uniqueIds = [...new Set(userIds.filter(Boolean))];
    await Promise.allSettled(uniqueIds.map((userId) => createNotification({ userId, ...payload })));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.branchId || !user.organizationId) return;

    if (form.toDate < form.fromDate) {
      setMessage('End date cannot be before start date.');
      return;
    }

    const selectedStudent = students.find((student) => student.id === form.studentId);
    if (isParent && !selectedStudent) {
      setMessage('Select a child before applying leave.');
      return;
    }

    const existingOverlap = selectedStudent && requests.some((request) =>
      request.studentId === selectedStudent.id &&
      ['pending', 'approved'].includes(request.status) &&
      rangesOverlap(form.fromDate, form.toDate, request.fromDate, request.toDate)
    );

    if (existingOverlap) {
      setMessage('This student already has a pending or approved leave request in the selected date range.');
      return;
    }

    setSaving(true);
    setMessage('');
    try {
      await createLeaveRequest({
        organizationId: user.organizationId,
        branchId: user.branchId,
        studentId: selectedStudent?.id ?? null,
        classId: selectedStudent?.classId ?? null,
        requesterId: user.id,
        leaveType: selectedStudent ? 'student' : 'staff',
        fromDate: form.fromDate,
        toDate: form.toDate,
        reason: form.reason.trim(),
      });

      const targetIds = [selectedStudent?.schoolClass.classTeacherId ?? ''].filter((targetId) => targetId && targetId !== user.id);

      await notifyTargets(targetIds, {
        title: selectedStudent ? `Leave Applied - ${selectedStudent.name}` : `Leave Applied - ${user.name}`,
        message: selectedStudent
          ? `${selectedStudent.name} has requested leave from ${form.fromDate} to ${form.toDate}.`
          : `${user.name} has requested leave from ${form.fromDate} to ${form.toDate}.`,
        type: 'leave',
        classId: selectedStudent?.classId ?? null,
        studentId: selectedStudent?.id ?? null,
        clickAction: '/leave',
        metadata: JSON.stringify({ fromDate: form.fromDate, toDate: form.toDate }),
      });

      setForm((current) => ({ ...current, reason: '' }));
      setMessage('Leave request submitted and targeted approvers were notified.');
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage('Could not submit leave request. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDecision = async (request: LeaveRequestRecord, status: 'approved' | 'rejected') => {
    if (!user || !canApprove(request)) return;
    const approverComment = actionComments[request.id]?.trim() || null;
    if (status === 'rejected' && !approverComment) {
      setMessage('Reject reason is required.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      await updateLeaveRequestStatus({
        leaveRequestId: request.id,
        status,
        approverId: user.id,
        approverComment,
      });

      if (status === 'approved' && request.studentId && request.classId) {
        for (const date of dateRange(request.fromDate, request.toDate)) {
          await recordLeaveAttendance({ studentId: request.studentId, classId: request.classId, date }).catch((error) => {
            console.warn('Could not mark approved leave in attendance:', error);
          });
        }
      }

      const parentId = request.student?.parent?.id;
      if (parentId) {
        await createNotification({
          userId: parentId,
          title: `Leave ${status === 'approved' ? 'Approved' : 'Rejected'} - ${request.student?.name ?? 'Student'}`,
          message: `${request.student?.name ?? 'Student'} leave request from ${request.fromDate} to ${request.toDate} was ${status}.`,
          type: 'leave',
          classId: request.classId ?? null,
          studentId: request.studentId ?? null,
          clickAction: '/leave',
          metadata: JSON.stringify({ status, approverComment: approverComment ?? '' }),
        });
      }

      setMessage(`Leave request ${status}. Parent notification queued.`);
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage(`Could not ${status} leave request.`);
    } finally {
      setSaving(false);
    }
  };

  if (!canUseLeave) {
    return (
      <div style={cardStyle}>
        <h1 style={{ color: '#f8fafc', marginTop: 0 }}>Leave Management</h1>
        <p style={{ color: '#fca5a5' }}>Your role does not have leave-management access.</p>
      </div>
    );
  }

  return (
    <div>
      <LoadingOverlay visible={loading} message="Loading leave requests…" hint="Fetching student and staff leave data." />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', margin: 0 }}>Leave Management</h1>
          <p style={{ color: '#475569', fontSize: 13, fontWeight: 600, marginTop: 6 }}>
            Principal sees all requests. Class teachers see only their class. Parents can apply and track status.
          </p>
        </div>
      </div>

      {message && (
        <div style={{ ...cardStyle, marginBottom: 20, color: message.includes('Could not') ? '#fca5a5' : '#bbf7d0' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          ['Total', stats.total],
          ['Pending', stats.pending],
          ['Approved', stats.approved],
          ['Rejected', stats.rejected],
        ].map(([label, value]) => (
          <div key={label} style={cardStyle}>
            <p style={{ color: '#94a3b8', fontSize: 12, margin: 0 }}>{label}</p>
            <p style={{ color: '#f8fafc', fontSize: 26, fontWeight: 800, margin: '8px 0 0' }}>{value}</p>
          </div>
        ))}
      </div>

      {isParent && (
        <form onSubmit={handleSubmit} style={{ ...cardStyle, marginBottom: 20 }}>
          <h2 style={{ color: '#f8fafc', fontSize: 18, marginTop: 0 }}>Apply Leave</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {isParent && (
              <label style={{ color: '#cbd5e1', fontSize: 12 }}>
                Student
                <select value={form.studentId} onChange={(event) => setForm((current) => ({ ...current, studentId: event.target.value }))} style={{ ...inputStyle, marginTop: 6 }} required>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>{student.name} - {classLabel(student)}</option>
                  ))}
                </select>
              </label>
            )}
            <label style={{ color: '#cbd5e1', fontSize: 12 }}>
              From
              <input type="date" value={form.fromDate} onChange={(event) => setForm((current) => ({ ...current, fromDate: event.target.value }))} style={{ ...inputStyle, marginTop: 6 }} required />
            </label>
            <label style={{ color: '#cbd5e1', fontSize: 12 }}>
              To
              <input type="date" value={form.toDate} onChange={(event) => setForm((current) => ({ ...current, toDate: event.target.value }))} style={{ ...inputStyle, marginTop: 6 }} required />
            </label>
          </div>
          <label style={{ display: 'block', color: '#cbd5e1', fontSize: 12, marginTop: 14 }}>
            Reason
            <textarea value={form.reason} onChange={(event) => setForm((current) => ({ ...current, reason: event.target.value }))} style={{ ...inputStyle, marginTop: 6, minHeight: 86, resize: 'vertical' }} required />
          </label>
          <button disabled={saving || (isParent && students.length === 0)} type="submit" style={{
            marginTop: 14,
            padding: '11px 18px',
            borderRadius: 10,
            border: 'none',
            background: saving ? '#475569' : 'linear-gradient(135deg, #2563eb, #4f46e5)',
            color: '#fff',
            fontWeight: 700,
            cursor: saving ? 'not-allowed' : 'pointer',
          }}>
            {saving ? 'Submitting...' : 'Submit Leave Request'}
          </button>
          {isParent && students.length === 0 && <p style={{ color: '#fbbf24', fontSize: 12 }}>No linked students found for this parent account.</p>}
        </form>
      )}

      <div style={{ ...cardStyle, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'end' }}>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>
            Status
            <select value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value as StatusFilter }))} style={{ ...inputStyle, marginTop: 6, minWidth: 160 }}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>
            Grade
            <select value={filters.grade} onChange={(event) => setFilters((current) => ({ ...current, grade: event.target.value }))} style={{ ...inputStyle, marginTop: 6, minWidth: 140 }}>
              <option value="all">All Grades</option>
              {availableGrades.map((grade) => <option key={grade} value={grade}>Grade {grade}</option>)}
            </select>
          </label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>
            Class
            <select value={filters.classId} onChange={(event) => setFilters((current) => ({ ...current, classId: event.target.value }))} style={{ ...inputStyle, marginTop: 6, minWidth: 160 }}>
              <option value="all">All Classes</option>
              {availableClasses.map((schoolClass) => <option key={schoolClass.id} value={schoolClass.id}>Grade {schoolClass.grade}-{schoolClass.section}</option>)}
            </select>
          </label>
          {isTeacher && classTeacherClassIds.size === 0 && (
            <p style={{ color: '#fbbf24', fontSize: 12, margin: 0 }}>Only class teachers can approve student leave requests.</p>
          )}
        </div>
      </div>

      {!loading && visibleRequests.length === 0 ? (
        <div style={cardStyle}>
          <p style={{ color: '#94a3b8', margin: 0 }}>No leave requests found for the selected filters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {visibleRequests.map((request) => {
            const tone = statusTone(request.status);
            return (
              <div key={request.id} style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <p style={{ color: '#f8fafc', fontSize: 16, fontWeight: 700, margin: 0 }}>
                      {request.student?.name ?? request.requester.name}
                    </p>
                    <p style={{ color: '#94a3b8', fontSize: 12, margin: '6px 0 0' }}>
                      {request.student ? classLabel(request.student) : 'Staff leave'} • {request.fromDate} to {request.toDate}
                    </p>
                  </div>
                  <span style={{ alignSelf: 'flex-start', padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 800, ...tone }}>
                    {request.status.toUpperCase()}
                  </span>
                </div>
                <p style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.6 }}>{request.reason}</p>
                <p style={{ color: '#64748b', fontSize: 12 }}>
                  Applied by {request.requester.name} ({request.requester.role})
                  {request.approver ? ` • ${request.status} by ${request.approver.name}` : ''}
                </p>

                {canApprove(request) && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 10, alignItems: 'center', marginTop: 12 }}>
                    <input
                      value={actionComments[request.id] ?? ''}
                      onChange={(event) => setActionComments((current) => ({ ...current, [request.id]: event.target.value }))}
                      placeholder="Optional approval/rejection comment"
                      style={inputStyle}
                    />
                    <button disabled={saving} onClick={() => handleDecision(request, 'approved')} style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: 'none',
                      background: '#16a34a',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}>
                      Approve
                    </button>
                    <button disabled={saving} onClick={() => handleDecision(request, 'rejected')} style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: 'none',
                      background: '#dc2626',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}>
                      Reject
                    </button>
                  </div>
                )}

                {request.approverComment && (
                  <p style={{ color: '#cbd5e1', fontSize: 12, marginBottom: 0 }}>Comment: {request.approverComment}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
