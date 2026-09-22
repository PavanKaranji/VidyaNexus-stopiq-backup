const {createAttendanceService}=require('./attendance');
const {readWorkingCalendar,publishedOverrides}=require('./working_calendar');
const managers=['principal','administrator','accountant'];
const readers=[...managers,'teacher','parent'];
const impact=(type)=>type==='holiday'?0:type==='half_day'?0.5:null;
function occurrenceDates(start,end,weekdays) {
  const dates=[];
  for(let d=new Date(start);d.toISOString().slice(0,10)<=end;d.setUTCDate(d.getUTCDate()+1))if(!weekdays.length||weekdays.includes(d.getUTCDay()||7))dates.push(d.toISOString().slice(0,10));
  return dates;
}
function createSchoolCalendarService(ErrorType) {
  const attendance=createAttendanceService(ErrorType);
  const fail=(code,message)=>{throw new ErrorType(code,message);};
  const scope=(caller,entity,roles=managers)=>attendance.scope(caller,entity,roles);
  async function tx(client,action){await client.query('begin');try{const r=await action();await client.query('commit');return r;}catch(e){await client.query('rollback');throw e;}}
  async function audit(client,caller,id,action,reason,before,after){await client.query('insert into school_calendar_audit(entry_id,actor_id,action,reason,before_state,after_state) values($1,$2,$3,$4,$5::jsonb,$6::jsonb)',[id,caller.id,action,reason,JSON.stringify(before),JSON.stringify(after)]);}
  const dto=(e)=>({id:e.id,academicYearId:e.academic_year_id,title:e.title,description:e.description,type:e.entry_type,startDate:e.starts_on,endDate:e.ends_on,weekdays:e.weekdays,status:e.status,version:e.version});
  async function get(client,id,lock=false){const e=(await client.query(`select *,starts_on::text as starts_on,ends_on::text as ends_on from school_calendar_entries where id=$1::uuid${lock?' for update':''}`,[id])).rows[0];if(!e)fail('not-found','Calendar entry not found.');return e;}
  async function save(client,caller,input,id=null){
    scope(caller,caller);
    return tx(client,async()=>{
      const before=id?await get(client,id):null;if(before)scope(caller,before);
      const ay=await attendance.year(client,before?.academic_year_id??input.academicYearId,true);scope(caller,ay);
      const current=id?await get(client,id,true):null;
      if(current&&(current.status!=='draft'||input.expectedVersion!==current.version))fail('already-exists','Only the current draft can be edited. Reload first.');
      const start=attendance.dateOnly(input.startDate),end=attendance.dateOnly(input.endDate);
      if(start<ay.starts||end>ay.ends||end<start||(new Date(end)-new Date(start))/86400000>730)fail('invalid-argument','Dates must be within this academic year (maximum 731 days).');
      const days=input.weekdays;
      if(!Array.isArray(days)||days.some((d)=>!Number.isInteger(d)||d<1||d>7)||new Set(days).size!==days.length)fail('invalid-argument','Select distinct weekdays or no repeat filter.');
      if(!['holiday','half_day','activity','exam','ptm'].includes(input.type)||typeof input.title!=='string'||!input.title.trim()||input.title.length>200||typeof input.description!=='string'||input.description.length>5000)fail('invalid-argument','A valid type, title and description are required.');
      if(!occurrenceDates(start,end,days).length)fail('invalid-argument','The selected weekdays do not occur in this date range.');
      const values=[input.title.trim(),input.description.trim(),input.type,start,end,days];
      const result=current?(await client.query('update school_calendar_entries set title=$2,description=$3,entry_type=$4,starts_on=$5,ends_on=$6,weekdays=$7,version=version+1 where id=$1 returning id',[current.id,...values])).rows[0]:
        (await client.query('insert into school_calendar_entries(academic_year_id,organization_id,branch_id,created_by,title,description,entry_type,starts_on,ends_on,weekdays) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning id',[ay.id,ay.organization_id,ay.branch_id,caller.id,...values])).rows[0];
      const after=await get(client,result.id);await audit(client,caller,result.id,current?'draft_updated':'draft_created','Calendar draft saved',current??{},after);return {entry:dto(after)};
    });
  }
  async function publish(client,caller,id,input){
    scope(caller,caller);
    const initial=await get(client,id);scope(caller,initial,impact(initial.entry_type)!==null?['principal']:managers);
    return tx(client,async()=>{
      await attendance.year(client,initial.academic_year_id,true);const e=await get(client,id,true);
      scope(caller,e,impact(e.entry_type)!==null?['principal']:managers);
      if(e.status!=='draft'||input.expectedVersion!==e.version)fail('already-exists','Calendar entry changed. Reload before publishing.');
      const weight=impact(e.entry_type),dates=occurrenceDates(e.starts_on,e.ends_on,e.weekdays);
      if(weight!==null){
        const config=await readWorkingCalendar(client,e.academic_year_id);if(!config.configured)fail('failed-precondition','Configure the working calendar before publishing holidays or half-days.');
        const published=await publishedOverrides(client,e.academic_year_id);
        if(published.some((p)=>dates.includes(p.date)))fail('already-exists','A published holiday or half-day already covers one of these dates. Cancel that entry first.');
        if(config.overrides.some((o)=>dates.includes(o.date)&&o.weight!==weight)&&input.replaceDateOverrides!==true)fail('failed-precondition','This conflicts with an explicit working-calendar date override. Principal must acknowledge replacing it for the duration of this publication.');
      }
      for(const date of dates)await client.query('insert into school_calendar_dates(entry_id,academic_year_id,date,weight) values($1,$2,$3,$4)',[e.id,e.academic_year_id,date,weight]);
      await client.query("update school_calendar_entries set status='published',version=version+1,published_by=$2,published_at=now() where id=$1",[id,caller.id]);
      const after=await get(client,id);await audit(client,caller,id,'published',input.replaceDateOverrides===true?'Published with explicit date override acknowledgement':'Calendar published',e,{...after,dates});return {entry:dto(after)};
    });
  }
  async function cancel(client,caller,id,input){
    scope(caller,caller);const initial=await get(client,id);scope(caller,initial,initial.status==='published'&&impact(initial.entry_type)!==null?['principal']:managers);
    if(typeof input.reason!=='string'||!input.reason.trim())fail('invalid-argument','Cancellation requires a reason.');
    return tx(client,async()=>{
      await attendance.year(client,initial.academic_year_id,true);const e=await get(client,id,true);
      scope(caller,e,e.status==='published'&&impact(e.entry_type)!==null?['principal']:managers);
      if(e.status==='cancelled'||e.version!==input.expectedVersion)fail('already-exists','Calendar entry changed. Reload before cancelling.');
      await client.query('update school_calendar_dates set is_active=false where entry_id=$1',[id]);
      await client.query("update school_calendar_entries set status='cancelled',version=version+1 where id=$1",[id]);
      const after=await get(client,id);await audit(client,caller,id,'cancelled',input.reason.trim(),e,after);return {entry:dto(after)};
    });
  }
  async function workspace(client,caller,input={}){
    scope(caller,caller,readers);
    const years=(await client.query('select id,name,start_date::text as "startDate",end_date::text as "endDate" from academic_years where branch_id=$1 and organization_id=$2 order by start_date desc,id',[caller.branch_id,caller.organization_id])).rows;
    const yearId=input.academicYearId||years[0]?.id;
    if(yearId&&!years.some((y)=>y.id===yearId))fail('permission-denied','Academic year is outside your branch.');
    const canManage=managers.includes(caller.role);
    const entries=(await client.query(`select *,starts_on::text as starts_on,ends_on::text as ends_on from school_calendar_entries where academic_year_id=$1 and branch_id=$2 and ($3 or status='published') order by school_calendar_entries.starts_on,title,id`,[yearId||null,caller.branch_id,canManage])).rows.map(dto);
    const dates=(await client.query(`select d.entry_id as "entryId",d.date::text as date,d.weight::float as weight from school_calendar_dates d join school_calendar_entries e on e.id=d.entry_id where d.academic_year_id=$1 and e.branch_id=$2 and d.is_active and e.status='published' order by d.date,e.title`,[yearId||null,caller.branch_id])).rows;
    return {years,academicYearId:yearId,entries,dates,canManage,canPublishWorkingDays:caller.role==='principal',workingCalendar:yearId?await readWorkingCalendar(client,yearId):null};
  }
  return {save,publish,cancel,workspace};
}
module.exports={createSchoolCalendarService,occurrenceDates,impact};
