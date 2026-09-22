import * as XLSX from 'xlsx';
export function parseImportRows(bytes:ArrayBuffer){
 const wb=XLSX.read(bytes,{type:'array',cellDates:false,raw:true});
 const sheet=wb.Sheets[wb.SheetNames[0]];
 if(!sheet)throw new Error('The workbook has no sheet.');
 return XLSX.utils.sheet_to_json<Record<string,unknown>>(sheet,{defval:'',raw:true}).map(r=>Object.fromEntries(Object.entries(r).map(([key,value])=>{
  const k=key.trim();let v=value;
  if(k==='Date'&&typeof v==='number'){
   const d=XLSX.SSF.parse_date_code(v);if(d)v=`${d.y}-${String(d.m).padStart(2,'0')}-${String(d.d).padStart(2,'0')}`;
  }
  if(['Start','End'].includes(k)&&typeof v==='number'&&v>=0&&v<1){const minutes=Math.round(v*1440);v=`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;}
  return [k,String(v??'').trim()];
 })));
}
export function resolveImportId(items:Array<{id:string;name:string}>,value:string,label:string){
 const found=items.filter(i=>i.id===value||i.name.toLowerCase()===value.toLowerCase());
 if(found.length!==1)throw new Error(label+' must uniquely match a name or ID in the selected class/branch.');
 return found[0].id;
}
