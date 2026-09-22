import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Plus, Trash2, Save} from 'lucide-react';
import {useAuthContext} from '../auth/AuthProvider';
import {getAcademicYears, type AcademicYearRecord} from '../services/schoolApi';
import {getWorkingCalendar, saveWorkingCalendar, type WorkingCalendar} from '../services/attendanceApi';
import {notifySetupChanged} from '../hooks/useSetupRefresh';
import './attendance.css';

export default function WorkingCalendarConfig() {
  const {user} = useAuthContext(); const navigate = useNavigate();
  const [years, setYears] = useState<AcademicYearRecord[]>([]);
  const [yearId, setYearId] = useState('');
  const [calendar, setCalendar] = useState<WorkingCalendar | null>(null);
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false); const [retry, setRetry] = useState(0);
  useEffect(() => {
    let live = true;
    if (user?.branchId) void getAcademicYears(user.branchId).then(({years: result}) => {
      if (live) {setYears(result); setYearId(result.find((y) => y.isActive)?.id ?? result[0]?.id ?? '');}
    }).catch((e: Error) => {if (live) setError(e.message);});
    return () => {live = false;};
  }, [user?.branchId, retry]);
  useEffect(() => {
    let live = true; setCalendar(null); setSaved(false); setError('');
    if (yearId) void getWorkingCalendar(yearId).then((value) => {if (live) setCalendar(value);}).catch((e: Error) => {if (live) setError(e.message);});
    return () => {live = false;};
  }, [yearId, retry]);
  const ay = years.find((y) => y.id === yearId);
  const update = (value: WorkingCalendar) => {setCalendar(value); setSaved(false);};
  return <section className="attendance-page">
    <h1>Working Calendar</h1>
    <label>Academic year<select value={yearId} onChange={(e) => setYearId(e.target.value)}>{years.map((y) => <option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
    {error && <div role="alert">{error} <button onClick={() => setRetry((r) => r + 1)}>Retry</button></div>}
    {!years.length && !error && <p>No academic year is available.</p>}
    {calendar && <form onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setError('');
      try {setCalendar(await saveWorkingCalendar(calendar)); setSaved(true); notifySetupChanged();}
      catch (e) {setError(e instanceof Error ? e.message : 'Calendar save failed.');}
      finally {setBusy(false);}
    }}>
      <fieldset disabled={busy || user?.role !== 'principal'}>
        <legend>Working weekdays</legend>
        <div className="attendance-weekdays">{['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((label, i) => <label key={label}><input type="checkbox" checked={calendar.workingWeekdays.includes(i + 1)} onChange={(e) => update({...calendar, workingWeekdays: e.target.checked ? [...calendar.workingWeekdays, i + 1] : calendar.workingWeekdays.filter((d) => d !== i + 1)})} />{label}</label>)}</div>
        <h2>Date overrides</h2>
        {calendar.overrides.map((o, i) => <div className="attendance-override" key={i}>
          <label>Date<input type="date" disabled={Boolean(o.calendarEntryId)} required min={ay?.startDate ?? undefined} max={ay?.endDate ?? undefined} value={o.date} onChange={(e) => update({...calendar, overrides: calendar.overrides.map((r, j) => j === i ? {...r, date: e.target.value} : r)})} /></label>
          <label>Day type<select disabled={Boolean(o.calendarEntryId)} aria-label="Day type" value={o.weight} onChange={(e) => update({...calendar, overrides: calendar.overrides.map((r, j) => j === i ? {...r, weight: Number(e.target.value)} : r)})}><option value={0}>Holiday (0)</option><option value={0.5}>Half-day (0.5)</option><option value={1}>Working day (1)</option></select></label>
          <label>Title<input disabled={Boolean(o.calendarEntryId)} required maxLength={200} value={o.title} onChange={(e) => update({...calendar, overrides: calendar.overrides.map((r, j) => j === i ? {...r, title: e.target.value} : r)})} /></label>
          <button disabled={Boolean(o.calendarEntryId)} type="button" title="Remove override" aria-label="Remove override" onClick={() => update({...calendar, overrides: calendar.overrides.filter((_, j) => j !== i)})}><Trash2 size={18} /></button>
          {o.calendarEntryId && <span>Published calendar entry</span>}
        </div>)}
        <button type="button" onClick={() => update({...calendar, overrides: [...calendar.overrides, {date: '', weight: 0, title: ''}]})}><Plus size={16} /> Add date override</button>
        <div className="attendance-actions"><button type="submit" disabled={!calendar.workingWeekdays.length}><Save size={16} />{busy ? 'Saving...' : 'Save working calendar'}</button></div>
      </fieldset>
      {saved && <p role="status">Working calendar saved.</p>}
      {calendar.configured && <button type="button" onClick={() => navigate('/classes')}>Continue to Classes</button>}
    </form>}
  </section>;
}
