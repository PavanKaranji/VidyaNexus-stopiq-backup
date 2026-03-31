export declare class MarkAttendanceDto {
    studentId: string;
    academicYearId: string;
    classSectionId: string;
    date: string;
    status: string;
    notes?: string;
}
declare class AttendanceRecordDto {
    studentId: string;
    status: string;
}
export declare class BulkAttendanceDto {
    academicYearId: string;
    classSectionId: string;
    date: string;
    records: AttendanceRecordDto[];
}
export {};
