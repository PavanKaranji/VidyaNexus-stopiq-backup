import { PrismaService } from '../prisma';
import { MarkAttendanceDto, BulkAttendanceDto } from './dto';
export declare class AttendanceService {
    private prisma;
    constructor(prisma: PrismaService);
    markAttendance(dto: MarkAttendanceDto, markedById: string): Promise<{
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
    markBulkAttendance(dto: BulkAttendanceDto, markedById: string): Promise<{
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
    getAttendanceSummary(studentId: string, academicYearId: string): Promise<{
        present: number;
        absent: number;
        total: number;
        percentage: number;
    }>;
}
