import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateClassDto, UpdateClassDto } from './dto';
export declare class ClassesService {
    private readonly prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateClassDto): Promise<{
        academicYear: {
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
        };
        grade: {
            id: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
            label: string;
            displayOrder: number;
        };
        classTeacher: {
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
        } | null;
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
    }>;
    findAll(filters: {
        academicYearId?: string;
        branchId?: string;
    }): Promise<({
        academicYear: {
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
        };
        grade: {
            id: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
            label: string;
            displayOrder: number;
        };
        classTeacher: {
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
        } | null;
        _count: {
            students: number;
            classWindowEntries: number;
            dailyTimetable: number;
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
    })[]>;
    findOne(id: string): Promise<{
        academicYear: {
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
        };
        grade: {
            id: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
            label: string;
            displayOrder: number;
        };
        classTeacher: {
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
        } | null;
        dailyTimetable: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            branchId: string;
            classSectionId: string;
            subject: string;
            periodNumber: number;
            dayOfWeek: number;
            teacherId: string;
        }[];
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
    }>;
    update(id: string, dto: UpdateClassDto): Promise<{
        academicYear: {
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
        };
        grade: {
            id: string;
            tenantId: string;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            deletedAt: Date | null;
            label: string;
            displayOrder: number;
        };
        classTeacher: {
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
        } | null;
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
    }>;
}
