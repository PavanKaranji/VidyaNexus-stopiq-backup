import {neonApi} from './neonApi';
import type {WorkingCalendar} from './attendanceApi';
export type CalendarType='holiday'|'half_day'|'activity'|'exam'|'ptm';
export type CalendarEntry={id:string;academicYearId:string;title:string;description:string;type:CalendarType;startDate:string;endDate:string;weekdays:number[];status:'draft'|'published'|'cancelled';version:number};
export type CalendarWorkspace={years:Array<{id:string;name:string}>;academicYearId:string;entries:CalendarEntry[];dates:Array<{entryId:string;date:string;weight:number|null}>;canManage:boolean;canPublishWorkingDays:boolean;workingCalendar:WorkingCalendar|null};
export const getCalendarWorkspace=(id:string)=>neonApi<CalendarWorkspace>(`/api/calendar/workspace${id?'?academicYearId='+encodeURIComponent(id):''}`);
export const saveCalendarDraft=(input:Omit<CalendarEntry,'id'|'status'|'version'>&{expectedVersion?:number},id?:string)=>neonApi('/api/calendar/entries'+(id?'/'+id:''),{method:'POST',body:JSON.stringify(input)});
export const publishCalendarEntry=(e:CalendarEntry,replaceDateOverrides:boolean)=>neonApi(`/api/calendar/entries/${e.id}/publish`,{method:'POST',body:JSON.stringify({expectedVersion:e.version,replaceDateOverrides})});
export const cancelCalendarEntry=(e:CalendarEntry,reason:string)=>neonApi(`/api/calendar/entries/${e.id}/cancel`,{method:'POST',body:JSON.stringify({expectedVersion:e.version,reason})});
export function calendarIcs(data:CalendarWorkspace){
  const escape=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vidya Nexus//School Calendar//EN','CALSCALE:GREGORIAN'];
  for(const d of data.dates){const e=data.entries.find((v)=>v.id===d.entryId);if(!e)continue;const end=new Date(d.date);end.setUTCDate(end.getUTCDate()+1);lines.push('BEGIN:VEVENT',`UID:${e.id}-${d.date}@vidyanexus`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}`,`DTSTART;VALUE=DATE:${d.date.replace(/-/g,'')}`,`DTEND;VALUE=DATE:${end.toISOString().slice(0,10).replace(/-/g,'')}`,`SUMMARY:${escape(e.title)}`,`DESCRIPTION:${escape(e.description)}`,'END:VEVENT');}
  lines.push('END:VCALENDAR');
  return lines.map((line)=>{let output='',part='';for(const char of line){if(new TextEncoder().encode(part+char).length>70){output+=part+'\r\n ';part='';}part+=char;}return output+part;}).join('\r\n')+'\r\n';
}
