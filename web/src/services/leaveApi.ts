import {neonApi} from './neonApi';
export type LeaveEffect = {date:string; state:string; details:Array<{periodNumber:number|null;state:string;recordId?:string}>};
export type LeaveRequest = {id:string;version:number;status:string;leaveType:string;fromDate:string;toDate:string;reason:string;comment:string|null;studentName:string|null;requesterName:string;canDecide:boolean;effects:LeaveEffect[]};
export type LeaveWorkspace = {years:Array<{id:string;name:string}>;students:Array<{id:string;name:string;grade:number;section:string;academicYearId:string}>;requests:LeaveRequest[];canFinalize:boolean};
export const getLeaveWorkspace=()=>neonApi<LeaveWorkspace>('/api/leave/workspace');
export const submitLeave=(input:Record<string,unknown>)=>neonApi('/api/leave/requests',{method:'POST',body:JSON.stringify(input)});
export const decideLeave=(r:LeaveRequest,status:'approved'|'rejected',comment:string)=>neonApi(`/api/leave/requests/${r.id}/decision`,{method:'POST',body:JSON.stringify({status,comment,expectedVersion:r.version})});
export const finalizeLeave=(r:LeaveRequest)=>neonApi(`/api/leave/requests/${r.id}/finalize-attendance`,{method:'POST',body:JSON.stringify({expectedVersion:r.version})});
