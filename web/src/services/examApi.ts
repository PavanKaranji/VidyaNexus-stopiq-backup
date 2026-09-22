import {neonApi} from './neonApi';
export type ExamInput={classId:string;classSubjectId:string;type:string;label:string;date:string;startTime:string;endTime:string;maxMarks:number|null;syllabus:string;instructions:string;reason:string;expectedVersion?:number};
export type ExamRecord=Omit<ExamInput,'reason'|'expectedVersion'>&{id:string;academicYearId:string;subject:string;status:'scheduled'|'cancelled';version:number};
export type ExamWorkspace={years:Array<{id:string;name:string}>;academicYearId:string;classes:Array<{id:string;grade:number;section:string}>;subjects:Array<{id:string;classId:string;name:string}>;exams:ExamRecord[];canCancel:boolean;manageableClassIds:string[]};
export const getExamWorkspace=(year:string)=>neonApi<ExamWorkspace>(`/api/exams/workspace${year?'?academicYearId='+encodeURIComponent(year):''}`);
export const saveExam=(input:ExamInput,id?:string)=>neonApi('/api/exams'+(id?'/'+id:''),{method:'POST',body:JSON.stringify(input)});
export const cancelExam=(e:ExamRecord,reason:string)=>neonApi(`/api/exams/${e.id}/cancel`,{method:'POST',body:JSON.stringify({expectedVersion:e.version,reason})});
