import {neonApi} from './neonApi';
export type TimetableSlot = {id:string;versionId:string;classId:string;dayOfWeek:number;periodNumber:number;teacherId:string;teacherName:string;classSubjectId:string;subject:string;startTime:string|null;endTime:string|null;roomId:string|null;roomName:string|null};
export type SlotInput = Pick<TimetableSlot,'dayOfWeek'|'periodNumber'|'teacherId'|'classSubjectId'|'roomId'> & {startTime:string;endTime:string};
export type TimetableVersion = {id:string;classId:string;revision:number;kind:'weekly'|'date';effectiveFrom:string;status:'draft'|'published';legacy:boolean;reason:string};
export type TimetableWorkspace = {years:Array<{id:string;name:string}>;academicYearId:string;classes:Array<{id:string;grade:number;section:string}>;subjects:Array<{id:string;name:string}>;teachers:Array<{id:string;name:string}>;rooms:Array<{id:string;name:string}>;versions:TimetableVersion[];slots:TimetableSlot[];effectiveSlots:TimetableSlot[];effectiveVersion:TimetableVersion|null;canManage:boolean};
export const getTimetableWorkspace = (input:Record<string,string>) => neonApi<TimetableWorkspace>(`/api/timetable/workspace?${new URLSearchParams(input)}`);
export const createTimetableVersion = (input:{classId:string;kind:'weekly'|'date';effectiveFrom:string;reason:string;slots:SlotInput[]}) => neonApi<{version:TimetableVersion}>('/api/timetable/versions',{method:'POST',body:JSON.stringify(input)});
export const publishTimetableVersion = (id:string) => neonApi(`/api/timetable/versions/${id}/publish`,{method:'POST',body:'{}'});
export const createTimetableRoom = (name:string) => neonApi('/api/timetable/rooms',{method:'POST',body:JSON.stringify({name})});
