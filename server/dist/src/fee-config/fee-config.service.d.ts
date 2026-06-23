import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';
export declare class FeeConfigService {
    private readonly prisma;
    private readonly onboardingService;
    constructor(prisma: PrismaService, onboardingService: OnboardingService);
    create(dto: CreateFeeConfigDto, actorUserId?: string): Promise<any>;
    findAll(branchId: string): Promise<any>;
    update(id: string, dto: UpdateFeeConfigDto): Promise<any>;
}
