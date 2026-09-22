async function publishedOverrides(client,yearId) {
  return (await client.query(`select d.date::text as date,d.weight::float as weight,e.title,e.id as "calendarEntryId"
    from school_calendar_dates d join school_calendar_entries e on e.id=d.entry_id
    where d.academic_year_id=$1 and d.is_active and d.weight is not null and e.status='published' order by d.date`,[yearId])).rows;
}
async function readWorkingCalendar(client,yearId) {
  const row=(await client.query('select working_weekdays from working_calendars where academic_year_id=$1',[yearId])).rows[0];
  const manual=(await client.query('select date::text as date,weight::float as weight,title from working_calendar_overrides where academic_year_id=$1 order by date',[yearId])).rows;
  const published=await publishedOverrides(client,yearId);
  return {academicYearId:yearId,configured:Boolean(row),workingWeekdays:row?.working_weekdays??[],overrides:[...manual.filter((o)=>!published.some((p)=>p.date===o.date)),...published].sort((a,b)=>a.date.localeCompare(b.date))};
}
function workingWeight(config,date) {return config.overrides.find((o)=>o.date===date)?.weight??(config.workingWeekdays.includes(new Date(date).getUTCDay()||7)?1:0);}
module.exports={publishedOverrides,readWorkingCalendar,workingWeight};
