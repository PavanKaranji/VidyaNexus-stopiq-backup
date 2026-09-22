import {useCallback, useEffect, useRef, useState} from 'react';
import {Plus, Trash2, Copy, Send, Save} from 'lucide-react';
import {getTimetableWorkspace, createTimetableVersion, publishTimetableVersion, createTimetableRoom, type TimetableWorkspace, type SlotInput} from '../services/timetableApi';
import './timetable.css';

const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
export default function TimetableManagement() {
  const [year,setYear] = useState(''); const [classId,setClassId] = useState(''); const [date,setDate] = useState(today);
  const [data,setData] = useState<TimetableWorkspace|null>(null);
  const [error,setError] = useState(''); const [message,setMessage] = useState(''); const [busy,setBusy] = useState(false);
  const [kind,setKind] = useState<'weekly'|'date'>('weekly'); const [effectiveFrom,setEffectiveFrom] = useState(today);
  const [reason,setReason] = useState(''); const [slots,setSlots] = useState<SlotInput[]>([]); const [room,setRoom] = useState('');
  const [tab,setTab] = useState<'schedule'|'editor'|'history'>('schedule'); const sequence = useRef(0);
  const load = useCallback(async () => {
    const current = ++sequence.current; setBusy(true); setError('');
    try {
      const result = await getTimetableWorkspace({...(year ? {academicYearId:year}:{}),...(classId?{classId}:{}),date});
      if (sequence.current !== current) return;
      setData(result); if (!year && result.academicYearId) setYear(result.academicYearId);
    } catch(e) {if (sequence.current === current) {setData(null);setError(e instanceof Error?e.message:'Timetable read failed.');}}
    finally {if (sequence.current === current) setBusy(false);}
  },[year,classId,date]);
  useEffect(() => {void load();return () => {sequence.current++;};},[load]);
  async function action(work:()=>Promise<unknown>,success:string) {
    setBusy(true);setError('');setMessage('');
    try {await work();await load();setMessage(success);} catch(e) {setError(e instanceof Error?e.message:'Timetable action failed.');} finally {setBusy(false);}
  }
  const changeSlot = (index:number,patch:Partial<SlotInput>) => setSlots((previous)=>previous.map((s,i)=>i===index?{...s,...patch}:s));
  function copyVersion(id:string) {
    setSlots((data?.slots.filter((s)=>s.versionId===id)??[]).map((s)=>({dayOfWeek:s.dayOfWeek,periodNumber:s.periodNumber,classSubjectId:s.classSubjectId??'',teacherId:s.teacherId,roomId:s.roomId,startTime:s.startTime?.slice(0,5)??'',endTime:s.endTime?.slice(0,5)??''})));
    setKind('weekly');setTab('editor');setReason('');setMessage('');
  }
  return <section className="timetable-page"><h1>Timetable</h1>
    {error && <div role="alert">{error}<button onClick={()=>void load()}>Retry</button></div>}
    {message && <p role="status">{message}</p>}
    <fieldset disabled={busy} className="timetable-filters"><legend>Schedule</legend>
      <label>Academic year<select aria-label="Academic year" value={year} onChange={(e)=>{setYear(e.target.value);setClassId('');setSlots([]);}}><option value="">Select year</option>{data?.years.map((y)=><option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
      <label>Class<select aria-label="Class" value={classId} onChange={(e)=>{setClassId(e.target.value);setSlots([]);setTab('schedule');setMessage('');}}><option value="">Select class</option>{data?.classes.map((c)=><option key={c.id} value={c.id}>{c.grade}-{c.section}</option>)}</select></label>
      <label>View date<input aria-label="View date" type="date" value={date} onChange={(e)=>setDate(e.target.value)}/></label>
    </fieldset>
    {busy && <p role="status">Loading...</p>}
    {classId && data && <>
      <div role="tablist" aria-label="Timetable views">{(['schedule','editor','history'] as const).map((t)=><button role="tab" aria-selected={tab===t} key={t} onClick={()=>setTab(t)}>{t==='schedule'?'Schedule':t==='editor'?'New revision':'History'}</button>)}</div>
      {tab==='schedule' && <section><h2>{date}</h2>
        <p>{data.effectiveVersion ? 'Revision '+data.effectiveVersion.revision+' · '+(data.effectiveVersion.kind==='date'?'One-date override':'Weekly'):'No published timetable for this date.'}</p>
        {data.effectiveVersion?.legacy && <p role="status">Legacy timetable: period times and rooms have not been configured.</p>}
        {data.effectiveVersion && !data.effectiveSlots.length && <p>No teaching periods scheduled.</p>}
        <div className="timetable-scroll"><table><thead><tr><th>Period</th><th>Time</th><th>Subject</th><th>Teacher</th><th>Room</th></tr></thead><tbody>{data.effectiveSlots.map((s)=><tr key={s.id}><td>{s.periodNumber}</td><td>{s.startTime?.slice(0,5)??'Not configured'}{s.endTime?' - '+s.endTime.slice(0,5):''}</td><td>{s.subject}</td><td>{s.teacherName}</td><td>{s.roomName??'Unassigned'}</td></tr>)}</tbody></table></div>
        {data.effectiveVersion && <button disabled={busy} onClick={()=>copyVersion(data.effectiveVersion!.id)}><Copy size={16}/>Copy to new revision</button>}
      </section>}
      {tab==='editor' && <form onSubmit={(e)=>{e.preventDefault();void action(async()=>{await createTimetableVersion({classId,kind,effectiveFrom,reason,slots});setTab('history');setSlots([]);setReason('');},'Draft saved.');}}>
        <fieldset disabled={busy}><legend>New revision</legend><div className="timetable-filters">
          <label>Schedule type<select aria-label="Schedule type" value={kind} onChange={(e)=>{const next=e.target.value as 'weekly'|'date';setKind(next);if(next==='date')setSlots((old)=>old.filter((s)=>s.dayOfWeek===(new Date(effectiveFrom).getUTCDay()||7)));}}><option value="weekly">Weekly, effective from date</option><option value="date">One-date override</option></select></label>
          <label>Effective date<input aria-label="Effective date" type="date" min={today()} required value={effectiveFrom} onChange={(e)=>{setEffectiveFrom(e.target.value);if(kind==='date')setSlots((old)=>old.map((s)=>({...s,dayOfWeek:new Date(e.target.value).getUTCDay()||7})));}}/></label>
          <label>Revision reason<input aria-label="Revision reason" required maxLength={2000} value={reason} onChange={(e)=>setReason(e.target.value)}/></label>
        </div>
        <div className="timetable-scroll"><table><thead><tr><th>Day</th><th>Period</th><th>Start</th><th>End</th><th>Subject</th><th>Teacher</th><th>Room</th><th></th></tr></thead><tbody>{slots.map((s,i)=><tr key={i}>
          <td><select aria-label={'Day '+(i+1)} value={s.dayOfWeek} disabled={kind==='date'} onChange={(e)=>changeSlot(i,{dayOfWeek:Number(e.target.value)})}>{weekdays.map((d,n)=><option key={d} value={n+1}>{d}</option>)}</select></td>
          <td><input aria-label={'Period '+(i+1)} className="period-input" type="number" min={1} max={30} required value={s.periodNumber} onChange={(e)=>changeSlot(i,{periodNumber:Number(e.target.value)})}/></td>
          <td><input aria-label={'Start '+(i+1)} type="time" required value={s.startTime} onChange={(e)=>changeSlot(i,{startTime:e.target.value})}/></td>
          <td><input aria-label={'End '+(i+1)} type="time" required value={s.endTime} onChange={(e)=>changeSlot(i,{endTime:e.target.value})}/></td>
          <td><select aria-label={'Subject '+(i+1)} required value={s.classSubjectId} onChange={(e)=>changeSlot(i,{classSubjectId:e.target.value})}><option value="">Select subject</option>{data.subjects.map((v)=><option key={v.id} value={v.id}>{v.name}</option>)}</select></td>
          <td><select aria-label={'Teacher '+(i+1)} required value={s.teacherId} onChange={(e)=>changeSlot(i,{teacherId:e.target.value})}><option value="">Select teacher</option>{data.teachers.map((v)=><option key={v.id} value={v.id}>{v.name}</option>)}</select></td>
          <td><select aria-label={'Room '+(i+1)} value={s.roomId??''} onChange={(e)=>changeSlot(i,{roomId:e.target.value||null})}><option value="">Unassigned</option>{data.rooms.map((v)=><option key={v.id} value={v.id}>{v.name}</option>)}</select></td>
          <td><button type="button" title="Remove period" aria-label={'Remove period '+(i+1)} onClick={()=>setSlots((old)=>old.filter((_,n)=>n!==i))}><Trash2 size={16}/></button></td>
        </tr>)}</tbody></table></div>
        <div className="timetable-actions"><button type="button" onClick={()=>setSlots([...slots,{dayOfWeek:kind==='date'?(new Date(effectiveFrom).getUTCDay()||7):1,periodNumber:1,startTime:'',endTime:'',classSubjectId:'',teacherId:'',roomId:null}])}><Plus size={16}/>Add period</button>
          <button type="submit" disabled={!reason.trim()}><Save size={16}/>Save draft</button></div>
        </fieldset>
      </form>}
      {tab==='history' && <section><h2>Revisions</h2><div className="timetable-scroll"><table><thead><tr><th>Revision</th><th>Effective date</th><th>Type</th><th>Status</th><th>Reason</th><th>Actions</th></tr></thead><tbody>{data.versions.map((v)=><tr key={v.id}><td>{v.revision}</td><td>{v.effectiveFrom}</td><td>{v.kind==='date'?'One-date':'Weekly'}</td><td>{v.status}</td><td>{v.reason}</td><td><div className="timetable-actions">
        <button disabled={busy} title="Copy revision" aria-label={'Copy revision '+v.revision} onClick={()=>copyVersion(v.id)}><Copy size={16}/></button>
        {v.status==='draft' && <button disabled={busy} aria-label={'Publish revision '+v.revision} onClick={()=>void action(()=>publishTimetableVersion(v.id),'Revision '+v.revision+' published.')}><Send size={16}/>Publish</button>}
      </div></td></tr>)}</tbody></table></div></section>}
      <form className="timetable-room" onSubmit={(e)=>{e.preventDefault();void action(async()=>{await createTimetableRoom(room);setRoom('');},'Room created.');}}><label>New room<input aria-label="New room" value={room} maxLength={100} onChange={(e)=>setRoom(e.target.value)}/></label><button disabled={busy||!room.trim()}><Plus size={16}/>Add room</button></form>
    </>}
  </section>;
}
