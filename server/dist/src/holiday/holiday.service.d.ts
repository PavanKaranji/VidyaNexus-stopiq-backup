import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateHolidayDto } from './dto';
export declare class HolidayService {
    private readonly prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateHolidayDto, actorUserId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string | null;
        description: string | null;
        title: string;
        date: Date;
    }>;
    findAll(branchId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string | null;
        description: string | null;
        title: string;
        date: Date;
    }[]>;
}
