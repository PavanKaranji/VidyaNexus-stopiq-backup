import { PrismaService } from '../prisma';
import { CreateAssignmentDto, UpdateAssignmentDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class AssignmentService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateAssignmentDto, user: CurrentUserPayload): Promise<{
        classSection: {
            id: string;
            tenantId: string;
            deletedAt: Date | null;
            createdById: string | null;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
            classTeacherId: string | null;
        };
        subject: {
            id: string;
            code: string | null;
            name: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.AssignmentStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        dueDate: Date;
        description: string | null;
        title: string;
        subjectId: string;
        fileUrl: string | null;
    }>;
    findAll(user: CurrentUserPayload, classSectionId?: string): Promise<({
        subject: {
            id: string;
            code: string | null;
            name: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
        };
        createdBy: {
            name: string;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.AssignmentStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        dueDate: Date;
        description: string | null;
        title: string;
        subjectId: string;
        fileUrl: string | null;
    })[]>;
    findOne(id: string, user: CurrentUserPayload): Promise<{
        classSection: {
            id: string;
            tenantId: string;
            deletedAt: Date | null;
            createdById: string | null;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
            classTeacherId: string | null;
        };
        subject: {
            id: string;
            code: string | null;
            name: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.AssignmentStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        dueDate: Date;
        description: string | null;
        title: string;
        subjectId: string;
        fileUrl: string | null;
    }>;
    update(id: string, dto: UpdateAssignmentDto, user: CurrentUserPayload): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.AssignmentStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        dueDate: Date;
        description: string | null;
        title: string;
        subjectId: string;
        fileUrl: string | null;
    }>;
    remove(id: string, user: CurrentUserPayload): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.AssignmentStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        dueDate: Date;
        description: string | null;
        title: string;
        subjectId: string;
        fileUrl: string | null;
    }>;
}
