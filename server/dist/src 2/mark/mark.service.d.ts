import { PrismaService } from '../prisma';
import { BulkCreateMarkDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class MarkService {
    private prisma;
    constructor(prisma: PrismaService);
    upsertMarks(dto: BulkCreateMarkDto, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        marks: number;
        studentId: string;
        classSectionId: string;
        subjectId: string;
        examType: import(".prisma/client").$Enums.ExamType;
    }[]>;
    getScorecard(studentId: string, user: CurrentUserPayload): Promise<({
        subject: {
            code: string | null;
            name: string;
        };
        createdBy: {
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        marks: number;
        studentId: string;
        classSectionId: string;
        subjectId: string;
        examType: import(".prisma/client").$Enums.ExamType;
    })[]>;
    getClassMarks(classSectionId: string, examType: any, user: CurrentUserPayload): Promise<({
        student: {
            id: string;
            admissionNo: string;
            fullName: string;
        };
        subject: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        marks: number;
        studentId: string;
        classSectionId: string;
        subjectId: string;
        examType: import(".prisma/client").$Enums.ExamType;
    })[]>;
}
