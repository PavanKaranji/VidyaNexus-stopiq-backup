import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';
export declare class FeeConfigService {
    private readonly prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateFeeConfigDto, actorUserId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }>;
    findAll(branchId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }[]>;
    update(id: string, dto: UpdateFeeConfigDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }>;
}
