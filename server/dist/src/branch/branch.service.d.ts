import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateBranchDto, UpdateBranchDto } from './dto';
export declare class BranchService {
    private prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateBranchDto): Promise<{
        organization: {
            id: string;
            code: string;
            slug: string;
            name: string;
            status: import(".prisma/client").$Enums.OrganizationStatus;
            approvedAt: Date | null;
            trialStartsAt: Date | null;
            trialEndsAt: Date | null;
            goLiveAt: Date | null;
            settings: import("@prisma/client/runtime/library").JsonValue | null;
            onboardingProgress: import("@prisma/client/runtime/library").JsonValue | null;
            createdAt: Date;
            updatedAt: Date;
        };
        academicYears: {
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
        }[];
    } & {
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
    }>;
    findAll(organizationId?: string): Promise<({
        organization: {
            id: string;
            code: string;
            slug: string;
            name: string;
            status: import(".prisma/client").$Enums.OrganizationStatus;
            approvedAt: Date | null;
            trialStartsAt: Date | null;
            trialEndsAt: Date | null;
            goLiveAt: Date | null;
            settings: import("@prisma/client/runtime/library").JsonValue | null;
            onboardingProgress: import("@prisma/client/runtime/library").JsonValue | null;
            createdAt: Date;
            updatedAt: Date;
        };
        academicYears: {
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
        }[];
        _count: {
            assets: number;
            users: number;
        };
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        organization: {
            id: string;
            code: string;
            slug: string;
            name: string;
            status: import(".prisma/client").$Enums.OrganizationStatus;
            approvedAt: Date | null;
            trialStartsAt: Date | null;
            trialEndsAt: Date | null;
            goLiveAt: Date | null;
            settings: import("@prisma/client/runtime/library").JsonValue | null;
            onboardingProgress: import("@prisma/client/runtime/library").JsonValue | null;
            createdAt: Date;
            updatedAt: Date;
        };
        academicYears: {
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
        }[];
        _count: {
            assets: number;
            users: number;
        };
    } & {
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
    }>;
    update(id: string, dto: UpdateBranchDto): Promise<{
        organization: {
            id: string;
            code: string;
            slug: string;
            name: string;
            status: import(".prisma/client").$Enums.OrganizationStatus;
            approvedAt: Date | null;
            trialStartsAt: Date | null;
            trialEndsAt: Date | null;
            goLiveAt: Date | null;
            settings: import("@prisma/client/runtime/library").JsonValue | null;
            onboardingProgress: import("@prisma/client/runtime/library").JsonValue | null;
            createdAt: Date;
            updatedAt: Date;
        };
        academicYears: {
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
        }[];
    } & {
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
