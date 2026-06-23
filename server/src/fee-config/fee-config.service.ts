import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';

@Injectable()
export class FeeConfigService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly onboardingService: OnboardingService,
  ) {}

  async create(dto: CreateFeeConfigDto, actorUserId?: string) {
    const branch = await this.prisma.branch.findUnique({
      where: { id: dto.branchId },
    });

    if (!branch) {
      throw new NotFoundException('Branch not found');
    }

    await this.onboardingService.ensureStepReady(branch.organizationId, 'FEES_CONFIGURED');

    const feeConfig = await this.prisma.feeConfig.create({
      data: {
        tenantId: branch.organizationId,
        branchId: dto.branchId,
        name: dto.name,
        amount: dto.amount,
        frequency: dto.frequency,
        createdById: actorUserId,
      },
    });

    await this.onboardingService.markStepCompleted(branch.organizationId, 'FEES_CONFIGURED', {
      branchId: dto.branchId,
      feeConfigId: feeConfig.id,
    });

    return feeConfig;
  }

  async findAll(branchId: string) {
    return this.prisma.feeConfig.findMany({
      where: { branchId },
      orderBy: [{ isActive: 'desc' }, { name: 'asc' }],
    });
  }

  async update(id: string, dto: UpdateFeeConfigDto) {
    const feeConfig = await this.prisma.feeConfig.findUnique({
      where: { id },
      include: { branch: true },
    });

    if (!feeConfig) {
      throw new NotFoundException('Fee configuration not found');
    }

    return this.prisma.feeConfig.update({
      where: { id },
      data: dto,
    });
  }
}
