import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createSchoolCalendarService,occurrenceDates}=require('../functions/school_calendar');
const {readWorkingCalendar}=require('../functions/working_calendar');
class E extends Error{constructor(code,message){super(message);this.code=code;}}
const service=createSchoolCalendarService(E);
const user=(role='principal',branch='a')=>({id:'u',role,branch_id:branch,organization_id:'o'});
const entry=()=>({id:'e',academic_year_id:'ay',branch_id:'a',organization_id:'o',title:'Holiday',description:'',entry_type:'holiday',starts_on:'2026-09-14',ends_on:'2026-09-14',weekdays:[],status:'draft',version:1});
function db(initial=entry(),manual=[]){const e={...initial};let active=false;const writes=[];return{e,writes,query:async(sql,p=[])=>{
 if(sql.includes('from academic_years'))return{rows:[{id:'ay',branch_id:'a',organization_id:'o',starts:'2026-01-01',ends:'2026-12-31'}]};
 if(sql.includes('select working_weekdays'))return{rows:[{working_weekdays:[1,2,3,4,5]}]};
 if(sql.includes('from working_calendar_overrides'))return{rows:manual};
 if(sql.includes('from school_calendar_dates d'))return{rows:active?[{date:e.starts_on,weight:0,title:e.title,calendarEntryId:e.id}]:[]};
 if(sql.startsWith('select')&&sql.includes('from school_calendar_entries'))return{rows:[{...e}]};
 if(/^(insert|update|delete)/.test(sql))writes.push({sql,p});
 if(sql.startsWith('insert into school_calendar_entries'))return{rows:[{id:'e'}]};
 if(sql.startsWith('insert into school_calendar_dates'))active=true;
 if(sql.startsWith('update school_calendar_dates'))active=false;
 if(sql.includes("set status='published'")){e.status='published';e.version++;}
 if(sql.includes("set status='cancelled'")){e.status='cancelled';e.version++;}
 return{rows:[],rowCount:0};
}};}
test('Administrator and Accountant may create holidays without Principal involvement',async()=>{
 for(const role of ['administrator','accountant']){const c=db();await service.save(c,user(role),{academicYearId:'ay',title:'Holiday',description:'',type:'holiday',startDate:'2026-09-14',endDate:'2026-09-14',weekdays:[]});assert.ok(c.writes.some(w=>w.sql.startsWith('insert into school_calendar_entries')));assert.ok(!c.writes.some(w=>w.sql.startsWith('insert into school_calendar_dates')));}
});
test('holiday and half-day publication is Principal-only; no attendance writes from drafts',async()=>{
 for(const type of ['holiday','half_day'])for(const role of ['administrator','accountant']){const c=db({...entry(),entry_type:type});await assert.rejects(service.publish(c,user(role),'e',{expectedVersion:1}),e=>e.code==='permission-denied');assert.equal(c.writes.length,0);}
});
test('Principal publication changes the effective calendar and cancellation restores original override',async()=>{
 const c=db(entry(),[{date:'2026-09-14',weight:1,title:'Special working Monday'}]);
 await assert.rejects(service.publish(c,user(),'e',{expectedVersion:1}),/explicit working-calendar/);
 await service.publish(c,user(),'e',{expectedVersion:1,replaceDateOverrides:true});
 assert.equal((await readWorkingCalendar(c,'ay')).overrides[0].weight,0);
 await service.cancel(c,user(),'e',{expectedVersion:2,reason:'Holiday withdrawn'});
 assert.equal((await readWorkingCalendar(c,'ay')).overrides[0].weight,1);
 assert.ok(!c.writes.some(w=>w.sql.includes('update working_calendar_overrides')||w.sql.includes('delete from working_calendar_overrides')));
});
test('cancelling a published attendance-impacting entry remains Principal-only',async()=>{
 for(const role of ['administrator','accountant'])await assert.rejects(service.cancel(db({...entry(),status:'published'}),user(role),'e',{expectedVersion:1,reason:'x'}),e=>e.code==='permission-denied');
});
test('all calendar write operations deny foreign branch entities',async()=>{
 const c=db({...entry(),branch_id:'b'});
 for(const work of [()=>service.save(c,user(),{},'e'),()=>service.publish(c,user(),'e',{}),()=>service.cancel(c,user(),'e',{reason:'x'})])await assert.rejects(work,e=>e.code==='permission-denied');
 await assert.rejects(service.save(db(),user('principal','b'),{academicYearId:'ay'}),e=>e.code==='permission-denied');
});
test('parent teacher and platform roles cannot create/edit/publish/cancel calendar entries',async()=>{
 for(const role of ['parent','teacher','platform_admin','super_admin'])for(const work of [()=>service.save(db(),user(role),{}),()=>service.publish(db(),user(role),'e',{}),()=>service.cancel(db(),user(role),'e',{})])await assert.rejects(work,e=>e.code==='permission-denied');
});
test('non-attendance activity publication preserves operational role access',async()=>{
 for(const role of ['administrator','accountant']){const c=db({...entry(),entry_type:'activity'});await service.publish(c,user(role),'e',{expectedVersion:1});assert.equal(c.e.status,'published');assert.equal(c.writes.find(w=>w.sql.startsWith('insert into school_calendar_dates')).p[3],null);}
});
test('stale publication and empty cancellation reason rejected',async()=>{
 await assert.rejects(service.publish(db(),user(),'e',{expectedVersion:0}),/changed/);
 await assert.rejects(service.cancel(db(),user(),'e',{expectedVersion:1,reason:' '}),/reason/);
});
test('weekly recurring dates are explicit and bounded, including leap day',()=>{
 assert.deepEqual(occurrenceDates('2026-09-14','2026-09-28',[1]),['2026-09-14','2026-09-21','2026-09-28']);
 assert.deepEqual(occurrenceDates('2028-02-28','2028-03-01',[]),['2028-02-28','2028-02-29','2028-03-01']);
});
test('workspace rejects a foreign AY',async()=>{
 await assert.rejects(service.workspace({query:async()=>({rows:[]})},user(),{academicYearId:'foreign'}),e=>e.code==='permission-denied');
});
