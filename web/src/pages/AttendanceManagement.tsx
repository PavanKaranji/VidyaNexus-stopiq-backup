import {useCallback, useEffect, useRef, useState} from 'react';
import {getAttendanceWorkspace, saveAttendance, saveActualPeriods, type AttendanceWorkspace} from '../services/attendanceApi';
import {useAuthContext} from '../auth/AuthProvider';
import './attendance.css';

export default function AttendanceManagement() {
  const {user} = useAuthContext();
  const [actualPeriods, setActualPeriods] = useState<number[]>([]);
  const [selectionReason, setSelectionReason] = useState('');
  const [year, setYear] = useState(''); const [classId, setClassId] = useState('');
  const [date, setDate] = useState(new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date()));
  const [period, setPeriod] = useState(''); const [workspace, setWorkspace] = useState<AttendanceWorkspace | null>(null);
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, string>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const requestVersion = useRef(0);
  const load = useCallback(async () => {
    const version = ++requestVersion.current;
    setError(''); setBusy(true);
    try {
      const data = await getAttendanceWorkspace({academicYearId: year, classId, date, periodNumber: period});
      if (version !== requestVersion.current) return;
      setWorkspace(data); setStatuses(Object.fromEntries(data.records.map((r) => [r.studentId, r.status]))); setReasons({});
      setActualPeriods(data.periodSelection?.periods.map((p) => p.periodNumber) ?? []);
      if (!year && data.academicYearId) setYear(data.academicYearId);
    } catch (e) {if (version === requestVersion.current) {setWorkspace(null); setError(e instanceof Error ? e.message : 'Attendance read failed.');}}
    finally {if (version === requestVersion.current) setBusy(false);}
  }, [year, classId, date, period]);
  useEffect(() => {void load(); return () => {requestVersion.current++;};}, [load]);
  return <section className="attendance-page"><h1>Attendance</h1>
    {error && <div role="alert">{error}<button onClick={() => void load()}>Retry</button></div>}
    <div className="attendance-filters">
      <label>Academic year<select aria-label="Academic year" value={year} onChange={(e) => {setYear(e.target.value); setClassClass('');}}><option value="">Select year</option>{workspace?.years.map((y) => <option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
      <label>Class<select aria-label="Class" value={classId} onChange={(e) => setClassClass(e.target.value)}><option value="">Select class</option>{workspace?.classes.map((c) => <option key={c.id} value={c.id}>{c.grade}-{c.section}</option>)}</select></label>
      <label>Date<input type="date" value={date} onChange={(e) => {setDate(e.target.value); setPeriod(''); setMessage('');}} /></label>
      {workspace?.mode === 'per_period' && <label>Period<select aria-label="Period" value={period} onChange={(e) => setPeriod(e.target.value)}><option value="">Select period</option>{workspace.periods.map((p) => <option key={p.periodNumber} value={p.periodNumber}>{p.periodNumber}: {p.subject}</option>)}</select></label>}
    </div>
    {workspace?.calendar && !workspace.calendar.configured && <p role="status">Attendance unavailable: working calendar not configured.</p>}
    {workspace?.mode === 'per_period' && classId && <section>
      <h2>Periods That Ran</h2>
      <p role="status">{workspace.periodSelection?.configured ? `Confirmed: ${workspace.periodSelection.periods.map((p) => p.periodNumber).join(', ') || 'No periods ran'}` : 'Attendance unavailable: Principal has not confirmed periods for this date.'}</p>
      {user?.role === 'principal' && <fieldset disabled={busy || !workspace.calendar?.configured}>
        <legend>Actual periods for {date}</legend>
        {Array.from(new Map([...(workspace.periodCandidates ?? []), ...(workspace.periodSelection?.periods ?? [])].map((p) => [p.periodNumber,p])).values()).sort((a,b) => a.periodNumber-b.periodNumber).map((p) => <label key={p.periodNumber}><input type="checkbox" checked={actualPeriods.includes(p.periodNumber)} onChange={(e) => setActualPeriods(e.target.checked ? [...actualPeriods,p.periodNumber] : actualPeriods.filter((n) => n !== p.periodNumber))} />Period {p.periodNumber}: {p.subject}</label>)}
        <label>Confirmation reason<input value={selectionReason} onChange={(e) => setSelectionReason(e.target.value)} /></label>
        <button disabled={!selectionReason.trim()} onClick={async () => {
          setBusy(true); setError(''); setMessage('');
          try {await saveActualPeriods({classId,date,periodNumbers:actualPeriods,expectedVersion:workspace.periodSelection?.version ?? 0,reason:selectionReason}); setSelectionReason(''); setPeriod(''); await load(); setMessage('Actual periods confirmed.');}
          catch(e) {setError(e instanceof Error ? e.message : 'Period confirmation failed.');}
          finally {setBusy(false);}
        }}>Confirm periods</button>
      </fieldset>}
    </section>}
    {busy && <p role="status">Loading...</p>}
    {message && <p role="status">{message}</p>}
    {workspace && <table><thead><tr><th>Student</th><th>Status</th><th>Correction reason</th><th>Action</th></tr></thead><tbody>{workspace.students.map((s) => {
      const existing = workspace.records.find((r) => r.studentId === s.id);
      return <tr key={s.id}><td>{s.name}</td><td><select disabled={busy} aria-label={`Status for ${s.name}`} value={statuses[s.id] ?? ''} onChange={(e) => setStatuses({...statuses, [s.id]: e.target.value})}><option value="">Unmarked</option>{['present','absent','leave'].map((status) => <option key={status}>{status}</option>)}</select></td>
        <td>{existing ? <input aria-label={`Correction reason for ${s.name}`} value={reasons[s.id] ?? ''} onChange={(e) => setReasons({...reasons, [s.id]: e.target.value})} /> : '-'}</td>
        <td><button disabled={busy || !workspace.calendar?.configured || !statuses[s.id] || (Boolean(existing) && !reasons[s.id]?.trim())} onClick={async () => {
          setBusy(true); setError(''); setMessage('');
          try {await saveAttendance({classId, studentId: s.id, date, mode: workspace.mode, periodNumber: Number(period), status: statuses[s.id], reason: reasons[s.id], expectedVersion: existing?.version}, existing?.id); await load(); setMessage(`${s.name}: ${existing ? 'correction' : 'attendance'} saved.`);}
          catch (e) {setError(e instanceof Error ? e.message : 'Attendance save failed.');}
          finally {setBusy(false);}
        }}>{existing ? 'Correct' : 'Mark'}</button></td></tr>;
    })}</tbody></table>}
  </section>;
  function setClassClass(value: string) {setClassId(value); setPeriod(''); setMessage('');}
}
