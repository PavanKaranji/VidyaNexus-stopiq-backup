import {useCallback,useEffect,useState} from 'react';
import {getLeaveWorkspace,submitLeave,decideLeave,finalizeLeave,type LeaveWorkspace,type LeaveRequest} from '../services/leaveApi';
import './attendance.css';

const labels:Record<string,string>={pending_manager:'Awaiting Principal/Administrator',waiting_periods:'Waiting for confirmed periods',waiting_calendar:'Working calendar not configured',deferred_date:'Waiting for leave date',applied:'Attendance applied',non_working_day:'Non-working day',not_applicable:'No student attendance effect'};
export default function LeaveManagement() {
  const [data,setData]=useState<LeaveWorkspace|null>(null);
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
  const [filter,setFilter]=useState('all'),[comments,setComments]=useState<Record<string,string>>({});
  const [form,setForm]=useState({studentId:'',academicYearId:'',fromDate:'',toDate:'',reason:''});
  const load=useCallback(async()=>{setBusy(true);setError('');try{setData(await getLeaveWorkspace());}catch(e){setData(null);setError(e instanceof Error?e.message:'Leave read failed.');}finally{setBusy(false);}},[]);
  useEffect(()=>{void load();},[load]);
  async function action(r:LeaveRequest,kind:'approved'|'rejected'|'finalize') {
    setBusy(true);setError('');setMessage('');
    try {if(kind==='finalize')await finalizeLeave(r);else await decideLeave(r,kind,comments[r.id]??'');await load();setMessage(kind==='finalize'?'Attendance effects refreshed.':`Leave ${kind}.`);}
    catch(e){setError(e instanceof Error?e.message:'Leave action failed.');}
    finally{setBusy(false);}
  }
  return <section className="attendance-page"><h1>Leave Management</h1>
    {error&&<div role="alert">{error}<button onClick={()=>void load()}>Retry</button></div>}
    {message&&<p role="status">{message}</p>}{busy&&<p role="status">Loading...</p>}
    <form onSubmit={async(e)=>{e.preventDefault();setBusy(true);setError('');setMessage('');try{await submitLeave({...form,leaveType:form.studentId?'student':'staff'});setForm({...form,reason:''});await load();setMessage('Leave request submitted.');}catch(e){setError(e instanceof Error?e.message:'Leave submission failed.');}finally{setBusy(false);}}}>
      <fieldset disabled={busy}><legend>New request</legend><div className="attendance-filters">
        <label>Student<select aria-label="Student" value={form.studentId} onChange={e=>setForm({...form,studentId:e.target.value})}><option value="">My staff leave</option>{data?.students.map(s=><option key={s.id} value={s.id}>{s.name} ({s.grade}-{s.section})</option>)}</select></label>
        {!form.studentId&&<label>Academic year<select aria-label="Academic year" required value={form.academicYearId} onChange={e=>setForm({...form,academicYearId:e.target.value})}><option value="">Select year</option>{data?.years.map(y=><option key={y.id} value={y.id}>{y.name}</option>)}</select></label>}
        <label>From<input required type="date" value={form.fromDate} onChange={e=>setForm({...form,fromDate:e.target.value})}/></label>
        <label>To<input required type="date" value={form.toDate} onChange={e=>setForm({...form,toDate:e.target.value})}/></label>
      </div><label>Reason<input required maxLength={2000} value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})}/></label><button>Submit leave request</button></fieldset>
    </form>
    <label>Status<select aria-label="Status" value={filter} onChange={e=>setFilter(e.target.value)}>{['all','pending','approved','rejected','pending_attendance'].map(s=><option key={s} value={s}>{s.replace(/_/g,' ')}</option>)}</select></label>
    {data?.requests.filter(r=>filter==='all'||r.status===filter||(filter==='pending_attendance'&&r.effects.some(e=>!['applied','non_working_day','not_applicable'].includes(e.state)))).map(r=><article key={r.id} data-leave-id={r.id} style={{borderBottom:'1px solid #cbd5e1',padding:'16px 0'}}>
      <h2>{r.studentName??r.requesterName}</h2><p>{r.fromDate} to {r.toDate} | {r.status} | Requested by {r.requesterName}</p><p>{r.reason}</p>{r.comment&&<p>School response: {r.comment}</p>}
      {r.canDecide&&r.status==='pending'&&<div><label>Decision comment<input aria-label={`Decision comment for ${r.id}`} value={comments[r.id]??''} onChange={e=>setComments({...comments,[r.id]:e.target.value})}/></label><button disabled={busy} onClick={()=>void action(r,'approved')}>Approve</button><button disabled={busy||!comments[r.id]?.trim()} onClick={()=>void action(r,'rejected')}>Reject</button></div>}
      {r.effects.length>0&&<table><thead><tr><th>Date</th><th>Attendance effect</th><th>Periods</th></tr></thead><tbody>{r.effects.map(e=><tr key={e.date}><td>{e.date}</td><td>{labels[e.state]??e.state}</td><td>{e.details.map(d=>`${d.periodNumber??'Daily'}: ${labels[d.state]??d.state}`).join('; ')||'-'}</td></tr>)}</tbody></table>}
      {data.canFinalize&&r.status==='approved'&&r.effects.some(e=>!['applied','non_working_day','not_applicable'].includes(e.state))&&<button disabled={busy} onClick={()=>void action(r,'finalize')}>Finalize attendance</button>}
    </article>)}
    {data&&!data.requests.length&&<p>No leave requests.</p>}
  </section>;
}
