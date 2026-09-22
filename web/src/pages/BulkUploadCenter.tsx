import {useCallback,useEffect,useRef,useState} from 'react';
import * as XLSX from 'xlsx';
import {Download,Upload} from 'lucide-react';
import {Link} from 'react-router-dom';
import {getTimetableWorkspace,createTimetableVersion,type TimetableWorkspace,type SlotInput} from '../services/timetableApi';
import {saveCalendarDraft} from '../services/calendarApi';
import {parseImportRows,resolveImportId as resolveId} from '../services/bulkImport';
import './timetable.css';
type Row=Record<string,string>;
type Result={row:number;status:'pending'|'saved'|'error';message:string};
const days=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
export default function BulkUploadCenter(){
 const [mode,setMode]=useState('timetable'),[year,setYear]=useState(''),[classId,setClassId]=useState(''),[date,setDate]=useState(''),[reason,setReason]=useState('');
 const [data,setData]=useState<TimetableWorkspace|null>(null),[rows,setRows]=useState<Row[]>([]),[results,setResults]=useState<Result[]>([]),[error,setError]=useState(''),[busy,setBusy]=useState(false),[savedVersion,setSavedVersion]=useState('');
 const sequence=useRef(0);
 const reset=()=>{setRows([]);setResults([]);setSavedVersion('');setError('');};
 const load=useCallback(async()=>{
  const n=++sequence.current;setBusy(true);setError('');
  try{const d=await getTimetableWorkspace({...(year?{academicYearId:year}:{}),...(classId?{classId}:{})});if(n===sequence.current){setData(d);if(!year)setYear(d.academicYearId);}}
  catch(e){if(n===sequence.current){setData(null);setError(e instanceof Error?e.message:'Import workspace failed.');}}
  finally{if(n===sequence.current)setBusy(false);}
 },[year,classId]);
 useEffect(()=>{void load();return()=>{sequence.current++;};},[load]);
 async function read(file:File){
  setBusy(true);reset();try{
   if(file.size>2*1024*1024)throw new Error('Maximum upload size is 2 MB.');
   const values=parseImportRows(await file.arrayBuffer());
   if(!values.length||values.length>500)throw new Error('Upload between 1 and 500 rows.');
   const required=mode==='timetable'?['Day','Period','Subject','Teacher','Start','End']:['Title','Date'];
   if(required.some(k=>!(k in values[0])))throw new Error('Required columns: '+required.join(', '));
   setRows(values);setResults(values.map((_,i)=>({row:i+2,status:'pending',message:''})));
  }catch(e){setError(e instanceof Error?e.message:'File could not be read.');}finally{setBusy(false);}
 }
 function template(){
  const rows=mode==='timetable'?[{Day:'Monday',Period:1,Subject:'Mathematics',Teacher:'Teacher name or ID',Start:'09:00',End:'10:00',Room:''}]:[{Title:'Holiday',Date:'2026-10-02',Description:''}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),'Import');XLSX.writeFile(wb,mode+'-template.xlsx');
 }
 async function save(){
  if(!data)return;setBusy(true);setError('');
  try{
   if(mode==='timetable'){
    if(!classId||!date||!reason.trim())throw new Error('Select class, effective date, and reason.');
    const errors:Result[]=[];const seen=new Set<string>();const slots:SlotInput[]=[];
    rows.forEach((r,i)=>{try{
     const day=days.indexOf(r.Day.toLowerCase())+1,period=Number(r.Period);
     if(!day||!Number.isInteger(period)||period<1)throw new Error('Invalid weekday or period.');
     if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.Start)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.End)||r.Start>=r.End)throw new Error('Use valid HH:MM start/end times.');
     const key=day+':'+period;if(seen.has(key))throw new Error('Duplicate day/period in this file.');seen.add(key);
     slots.push({dayOfWeek:day,periodNumber:period,classSubjectId:resolveId(data.subjects,r.Subject,'Subject'),teacherId:resolveId(data.teachers,r.Teacher,'Teacher'),roomId:r.Room?resolveId(data.rooms,r.Room,'Room'):null,startTime:r.Start,endTime:r.End});
    }catch(e){errors.push({row:i+2,status:'error',message:e instanceof Error?e.message:'Invalid row'});}});
    if(errors.length){setResults(rows.map((_,i)=>errors.find(e=>e.row===i+2)??{row:i+2,status:'pending',message:'Not saved: file has invalid rows.'}));throw new Error('Fix the marked rows and upload the corrected file. No draft was created.');}
    const result=await createTimetableVersion({classId,kind:'weekly',effectiveFrom:date,reason:reason.trim(),slots});setSavedVersion(result.version.id);setResults(rows.map((_,i)=>({row:i+2,status:'saved',message:'Draft revision '+result.version.revision})));
   }else{
    const next=[...results];
    for(let i=0;i<rows.length;i++){
     if(next[i]?.status==='saved')continue;
     try{
      const r=rows[i];await saveCalendarDraft({academicYearId:year,title:r.Title,description:r.Description??'',type:'holiday',startDate:r.Date,endDate:r.Date,weekdays:[]});
      next[i]={row:i+2,status:'saved',message:'Calendar draft created'};
     }catch(e){next[i]={row:i+2,status:'error',message:e instanceof Error?e.message:'Draft failed'};}
     setResults([...next]);
    }
    if(next.some(r=>r.status==='error'))setError('Some drafts failed. Saved rows are not resubmitted when retrying.');
   }
  }catch(e){setError(e instanceof Error?e.message:'Import failed.');}finally{setBusy(false);}
 }
 return <section className="timetable-page"><h1>Bulk Upload</h1>
  {error&&<div role="alert">{error}</div>}{busy&&<p role="status">Working...</p>}
  <div className="timetable-filters">
   <label>Import type<select aria-label="Import type" disabled={busy} value={mode} onChange={e=>{setMode(e.target.value);reset();}}><option value="timetable">Timetable draft</option><option value="holidays">Holiday drafts</option></select></label>
   <label>Academic year<select aria-label="Academic year" disabled={busy} value={year} onChange={e=>{setYear(e.target.value);setClassId('');reset();}}><option value="">Select year</option>{data?.years.map(y=><option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
   {mode==='timetable'&&<><label>Class<select aria-label="Class" disabled={busy} value={classId} onChange={e=>{setClassId(e.target.value);reset();}}><option value="">Select class</option>{data?.classes.map(c=><option key={c.id} value={c.id}>{c.grade}-{c.section}</option>)}</select></label>
   <label>Effective from<input aria-label="Effective from" disabled={busy} type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Reason<input aria-label="Reason" disabled={busy} value={reason} onChange={e=>setReason(e.target.value)}/></label></>}
  </div>
  <div className="timetable-actions"><button disabled={busy} onClick={template}><Download size={16}/>Template</button><label>File<input aria-label="File" type="file" accept=".xlsx,.xls,.csv" disabled={busy||!data?.canManage} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void read(file);}}/></label>
  <button disabled={busy||!rows.length||!data?.canManage||Boolean(savedVersion)||results.every(r=>r.status==='saved')} onClick={()=>void save()}><Upload size={16}/>Create drafts</button>
  <button disabled={busy} onClick={()=>void load()}>Reload workspace</button></div>
  {savedVersion&&<p role="status">Timetable draft created. <Link to="/timetable">Review timetable</Link></p>}
  {mode==='holidays'&&results.some(r=>r.status==='saved')&&<p role="status">Calendar drafts created. <Link to="/school-calendar">Review calendar</Link></p>}
  <div className="timetable-scroll"><table><thead><tr><th>Row</th>{Object.keys(rows[0]??{}).map(k=><th key={k}>{k}</th>)}<th>Result</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td>{i+2}</td>{Object.keys(rows[0]).map(k=><td key={k}>{r[k]}</td>)}<td>{results[i]?.status}: {results[i]?.message}</td></tr>)}</tbody></table></div>
 </section>;
}
