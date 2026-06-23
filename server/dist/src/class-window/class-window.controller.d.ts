import { type CurrentUserPayload } from '../common/decorators';
import { ClassWindowService } from './class-window.service';
import { CreateClassWindowEntryDto, ParentClassWindowQueryDto } from './dto';
export declare class ClassWindowController {
    private readonly classWindowService;
    constructor(classWindowService: ClassWindowService);
    create(dto: CreateClassWindowEntryDto, user: CurrentUserPayload): Promise<{
        classSection: {
            grade: {
                id: string;
                tenantId: string;
                syllabusType: import(".prisma/client").$Enums.SyllabusType;
                deletedAt: Date | null;
                label: string;
                displayOrder: number;
            };
        } & {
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
        createdBy: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string;
        classSectionId: string;
        description: string;
        date: Date;
        subject: string;
        periodNumber: number;
    }>;
    findByClass(classSectionId: string, date?: string): Promise<({
        createdBy: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string;
        classSectionId: string;
        description: string;
        date: Date;
        subject: string;
        periodNumber: number;
    })[]>;
    findForParent(query: ParentClassWindowQueryDto, user: CurrentUserPayload): Promise<({
        createdBy: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string;
        classSectionId: string;
        description: string;
        date: Date;
        subject: string;
        periodNumber: number;
    })[]>;
}
