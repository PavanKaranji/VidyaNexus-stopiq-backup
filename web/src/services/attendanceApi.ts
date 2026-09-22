import {neonApi} from './neonApi';

export type WorkingCalendar = {
  academicYearId: string; configured: boolean; workingWeekdays: number[];
  overrides: Array<{date: string; weight: number; title: string; calendarEntryId?:string}>;
};
export type AttendanceRecord = {id: string; studentId: string; date: string; status: string; version: number; periodNumber: number | null};
export type AttendanceReport = {
  records: AttendanceRecord[];
  corrections: Array<{id: string; correctedAt: string; actorName: string; reason: string; before: {status: string}; after: {status: string}}>;
  summary: {unavailable: string | null; workingDays: number | null; presentDays: number | null; unmarkedDays: number | null; percentage: number | null};
};
export type AttendanceWorkspace = {
  years: Array<{id: string; name: string; isActive: boolean}>;
  classes: Array<{id: string; grade: number; section: string}>;
  students: Array<{id: string; name: string; admissionNumber: string}>;
  records: AttendanceRecord[];
  periods: Array<{periodNumber: number; subject: string}>;
  periodCandidates?: Array<{periodNumber: number; subject: string}>;
  periodSelection?: {configured: boolean; version: number; periods: Array<{periodNumber: number; subject: string}>};
  mode: string; academicYearId?: string; calendar: WorkingCalendar | null;
};
export const getWorkingCalendar = (id: string) => neonApi<WorkingCalendar>(`/api/attendance/years/${id}/calendar`);
export const saveWorkingCalendar = (value: WorkingCalendar) => neonApi<WorkingCalendar>(`/api/attendance/years/${value.academicYearId}/calendar`, {method: 'POST', body: JSON.stringify(value)});
export const getAttendanceReport = (studentId: string, yearId: string) => neonApi<AttendanceReport>(`/api/attendance/students/${studentId}?academicYearId=${encodeURIComponent(yearId)}`);
export const getAttendanceWorkspace = (query: Record<string, string>) => neonApi<AttendanceWorkspace>(`/api/attendance/workspace?${new URLSearchParams(Object.entries(query).filter(([, v]) => v))}`);
export const saveAttendance = (input: Record<string, unknown>, id?: string) => neonApi<{record: AttendanceRecord}>(id ? `/api/attendance/records/${id}/correct` : '/api/attendance/records', {method: 'POST', body: JSON.stringify(input)});
export const saveActualPeriods = (input: {classId: string; date: string; periodNumbers: number[]; expectedVersion: number; reason: string}) => neonApi('/api/attendance/period-selection', {method:'POST', body:JSON.stringify(input)});
