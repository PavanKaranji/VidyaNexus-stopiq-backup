import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto';
export declare class AcademicYearService {
    private prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateAcademicYearDto): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    findAll(branchId: string): Promise<({
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
        _count: {
            classSections: number;
            enrollments: number;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    })[]>;
    findActive(branchId: string): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
        classSections: ({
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
        })[];
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    findOne(id: string): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
        classSections: ({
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
        })[];
        _count: {
            enrollments: number;
            attendances: number;
            invoices: number;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    update(id: string, dto: UpdateAcademicYearDto): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    activate(id: string): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    deactivate(id: string): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        tenantId: string;
        isActive: boolean;
        deletedAt: Date | null;
        branchId: string;
        startDate: Date;
        endDate: Date;
        createdById: string | null;
        updatedById: string | null;
    }>;
}
