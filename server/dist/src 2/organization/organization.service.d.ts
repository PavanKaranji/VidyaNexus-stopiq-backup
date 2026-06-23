import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateOrganizationDto, UpdateOrganizationDto } from './dto';
export declare class OrganizationService {
    private prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateOrganizationDto): Promise<{
        branches: {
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
        }[];
    } & {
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
    }>;
    findAll(): Promise<({
        branches: {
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
        }[];
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        branches: {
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
        }[];
    } & {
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
    }>;
    update(id: string, dto: UpdateOrganizationDto): Promise<{
        branches: {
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
        }[];
    } & {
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
