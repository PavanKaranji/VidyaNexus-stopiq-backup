import {useEffect, useState} from 'react';
import {getAttendanceReport, type AttendanceReport} from '../../services/attendanceApi';
import '../../pages/attendance.css';

export default function StudentAttendance({studentId, years, initialYearId}: {studentId: string; years: Array<{id: string; name: string}>; initialYearId?: string}) {
  const [year, setYear] = useState(initialYearId ?? years[0]?.id ?? '');
  const [data, setData] = useState<AttendanceReport | null>(null);
  const [error, setError] = useState(''); const [retry, setRetry] = useState(0);
  useEffect(() => {
    let live = true; setData(null); setError('');
    if (year) void getAttendanceReport(studentId, year).then((r) => {if (live) setData(r);}).catch((e: Error) => {if (live) setError(e.message);});
    return () => {live = false;};
  }, [studentId, year, retry]);
  return <section className="attendance-page"><h2>Student attendance</h2>
    <label>Academic year<select aria-label="Academic year" value={year} onChange={(e) => setYear(e.target.value)}>{years.map((y) => <option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
    {error && <div role="alert">{error}<button onClick={() => setRetry((r) => r + 1)}>Retry</button></div>}
    {!data && !error && <p>{year ? 'Loading attendance...' : 'No academic year available.'}</p>}
    {data && <>
      {data.summary.unavailable ? <p role="status">Attendance percentage unavailable: {data.summary.unavailable.toLowerCase()}.</p> : <p>Attendance: {data.summary.percentage === null ? 'No elapsed working days' : `${data.summary.percentage}%`} | Present: {data.summary.presentDays} | Working days: {data.summary.workingDays} | Unmarked: {data.summary.unmarkedDays}</p>}
      <table><thead><tr><th>Date</th><th>Period</th><th>Status</th></tr></thead><tbody>{data.records.map((r) => <tr key={r.id}><td>{r.date}</td><td>{r.periodNumber ?? 'Daily'}</td><td>{r.status}</td></tr>)}</tbody></table>
      {!data.records.length && <p>No attendance recorded for this academic year.</p>}
      <h2>Correction history</h2>
      {data.corrections.map((r) => <p key={r.id}>{new Date(r.correctedAt).toLocaleString()} · {r.actorName}: {r.before.status} → {r.after.status} · {r.reason}</p>)}
      {!data.corrections.length && <p>No corrections recorded.</p>}
    </>}
  </section>;
}
