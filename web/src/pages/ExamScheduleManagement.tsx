import {useCallback,useEffect,useRef,useState} from 'react';
import {Plus,Save,SquarePen,X} from 'lucide-react';
import {getExamWorkspace,saveExam,cancelExam,type ExamRecord,type ExamWorkspace} from '../services/examApi';
import './timetable.css';
const blank=()=>({classId:'',classSubjectId:'',type:'unit_test',label:'',date:'',startTime:'09:00',endTime:'10:00',maxMarks:'',syllabus:'',instructions:'',reason:''});
export default function ExamScheduleManagement(){
 const [year,setYear]=useState(''),[data,setData]=useState<ExamWorkspace|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const [form,setForm]=useState(blank),[editing,setEditing]=useState<ExamRecord|null>(null),[open,setOpen]=useState(false),[reasons,setReasons]=useState<Record<string,string>>({}),[status,setStatus]=useState('scheduled');const seq=useRef(0);
 const load=useCallback(async()=>{const n=++seq.current;setBusy(true);setError('');try{const d=await getExamWorkspace(year);if(n===seq.current){setData(d);if(!year&&d.academicYearId)setYear(d.academicYearId);}}catch(e){if(n===seq.current){setData(null);setError(e instanceof Error?e.message:'Exam read failed.');}}finally{if(n===seq.current)setBusy(false);}},[year]);
 useEffect(()=>{void load();return()=>{seq.current++;};},[load]);
 async function action(work:()=>Promise<unknown>,success:string){setBusy(true);setError('');setMessage('');try{await work();await load();setMessage(success);}catch(e){setError(e instanceof Error?e.message:'Exam action failed.');}finally{setBusy(false);}}
 return <section className="timetable-page"><h1>Exam Schedule</h1>{error&&<div role="alert">{error}<button onClick={()=>void load()}>Retry</button></div>}{message&&<p role="status">{message}</p>}
  <div className="timetable-filters"><label>Academic year<select aria-label="Academic year" disabled={busy} value={year} onChange={(e)=>{setYear(e.target.value);setOpen(false);}}><option value="">Select year</option>{data?.years.map((y)=><option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
  <button disabled={busy||!data?.manageableClassIds.length} onClick={()=>{setForm(blank());setEditing(null);setOpen(true);}}><Plus size={16}/>New exam</button>
  <label>Status<select aria-label="Status" value={status} onChange={(e)=>setStatus(e.target.value)}><option value="scheduled">Scheduled</option><option value="cancelled">Cancelled</option></select></label></div>
  {busy&&<p role="status">Loading...</p>}
  {open&&<form onSubmit={(e)=>{e.preventDefault();void action(async()=>{await saveExam({...form,maxMarks:form.maxMarks?Number(form.maxMarks):null,expectedVersion:editing?.version},editing?.id);setOpen(false);},'Exam saved.');}}><fieldset disabled={busy}><legend>{editing?'Edit exam':'New exam'}</legend><div className="timetable-filters">
    <label>Class<select aria-label="Class" required disabled={Boolean(editing)} value={form.classId} onChange={(e)=>setForm({...form,classId:e.target.value,classSubjectId:''})}><option value="">Select class</option>{data?.classes.filter(c=>data.manageableClassIds.includes(c.id)).map(c=><option key={c.id} value={c.id}>{c.grade}-{c.section}</option>)}</select></label>
    <label>Subject<select aria-label="Subject" required value={form.classSubjectId} onChange={(e)=>setForm({...form,classSubjectId:e.target.value})}><option value="">Select subject</option>{data?.subjects.filter(s=>s.classId===form.classId).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
    <label>Type<select aria-label="Type" value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})}>{[['unit_test','Unit test'],['test','Test'],['mid_term','Mid term'],['final','Final']].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
    <label>Label<input aria-label="Label" required maxLength={80} value={form.label} onChange={(e)=>setForm({...form,label:e.target.value})}/></label>
    <label>Date<input aria-label="Date" type="date" required value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})}/></label>
    <label>Start<input aria-label="Start" type="time" required value={form.startTime} onChange={(e)=>setForm({...form,startTime:e.target.value})}/></label>
    <label>End<input aria-label="End" type="time" required value={form.endTime} onChange={(e)=>setForm({...form,endTime:e.target.value})}/></label>
    <label>Maximum marks<input aria-label="Maximum marks" type="number" min="0.01" step="any" value={form.maxMarks} onChange={(e)=>setForm({...form,maxMarks:e.target.value})}/></label>
    <label>Syllabus<input aria-label="Syllabus" maxLength={5000} value={form.syllabus} onChange={(e)=>setForm({...form,syllabus:e.target.value})}/></label>
    <label>Instructions<input aria-label="Instructions" maxLength={5000} value={form.instructions} onChange={(e)=>setForm({...form,instructions:e.target.value})}/></label>
    <label>Reason<input aria-label="Reason" required value={form.reason} onChange={(e)=>setForm({...form,reason:e.target.value})}/></label>
  </div><div className="timetable-actions"><button type="submit"><Save size={16}/>Save exam</button><button type="button" onClick={()=>setOpen(false)}>Cancel</button></div></fieldset></form>}
  <div className="timetable-scroll"><table><thead><tr><th>Exam / subject</th><th>Class</th><th>Date / time</th><th>Marks</th><th>Syllabus / instructions</th><th>Actions</th></tr></thead><tbody>{data?.exams.filter(e=>e.status===status).map(e=>{const c=data.classes.find(c=>c.id===e.classId);return <tr key={e.id} data-exam-id={e.id}><td>{e.label}<br/>{e.subject}</td><td>{c?.grade}-{c?.section}</td><td>{e.date}<br/>{e.startTime} - {e.endTime}</td><td>{e.maxMarks??'-'}</td><td>{e.syllabus}<br/>{e.instructions}</td><td>
    {e.status==='scheduled'&&data.manageableClassIds.includes(e.classId)&&<button disabled={busy} onClick={()=>{setEditing(e);setForm({...e,maxMarks:e.maxMarks?.toString()??'',reason:''});setOpen(true);}}><SquarePen size={16}/>Edit</button>}
    {e.status==='scheduled'&&data.canCancel&&<><input aria-label={'Cancellation reason for '+e.label} value={reasons[e.id]??''} onChange={(event)=>setReasons({...reasons,[e.id]:event.target.value})}/><button disabled={busy||!reasons[e.id]?.trim()} onClick={()=>void action(()=>cancelExam(e,reasons[e.id]),'Exam cancelled.')}><X size={16}/>Cancel exam</button></>}
  </td></tr>;})}</tbody></table></div>{data&&!data.exams.some(e=>e.status===status)&&<p>No {status} exams.</p>}
 </section>;
}
