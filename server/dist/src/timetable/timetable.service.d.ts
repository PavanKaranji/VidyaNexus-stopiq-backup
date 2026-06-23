import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { UpsertTimetableDto } from './dto';
export declare class TimetableService {
    private readonly prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    upsert(dto: UpsertTimetableDto): Promise<({
        teacher: {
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
        classSectionId: string;
        subject: string;
        periodNumber: number;
        dayOfWeek: number;
        teacherId: string;
    })[]>;
    findAll(filters: {
        classSectionId?: string;
        teacherId?: string;
    }): Promise<({
        classSection: {
            academicYear: {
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
        teacher: {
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
        classSectionId: string;
        subject: string;
        periodNumber: number;
        dayOfWeek: number;
        teacherId: string;
    })[]>;
}
