import { AttendanceService } from './attendance.service';
import { MarkAttendanceDto, BulkAttendanceDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    markAttendance(dto: MarkAttendanceDto, user: CurrentUserPayload): Promise<{
        student: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            address: string | null;
            deletedAt: Date | null;
            branchId: string | null;
            parentUserId: string | null;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.AttendanceStatus;
        createdAt: Date;
        tenantId: string;
        academicYearId: string;
        studentId: string;
        classSectionId: string;
        date: Date;
        markedById: string;
        notes: string | null;
    }>;
    markBulkAttendance(dto: BulkAttendanceDto, user: CurrentUserPayload): Promise<{
        message: string;
        count: number;
    }>;
    findByDate(academicYearId: string, classSectionId: string, date: string): Promise<({
        student: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            address: string | null;
            deletedAt: Date | null;
            branchId: string | null;
            parentUserId: string | null;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.AttendanceStatus;
        createdAt: Date;
        tenantId: string;
        academicYearId: string;
        studentId: string;
        classSectionId: string;
        date: Date;
        markedById: string;
        notes: string | null;
    })[]>;
    findByStudent(studentId: string, academicYearId?: string): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.AttendanceStatus;
        createdAt: Date;
        tenantId: string;
        academicYearId: string;
        studentId: string;
        classSectionId: string;
        date: Date;
        markedById: string;
        notes: string | null;
    }[]>;
    getSummary(studentId: string, academicYearId: string): Promise<{
        present: number;
        absent: number;
        total: number;
        percentage: number;
    }>;
}
