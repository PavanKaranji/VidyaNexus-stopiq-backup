import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateHolidayDto } from './dto';

@Injectable()
export class HolidayService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly onboardingService: OnboardingService,
  ) {}

  async create(dto: CreateHolidayDto, actorUserId?: string) {
    const branch = await this.prisma.branch.findUnique({
      where: { id: dto.branchId },
    });

    if (!branch) {
      throw new NotFoundException('Branch not found');
    }

    await this.onboardingService.ensureStepReady(branch.organizationId, 'HOLIDAYS_CONFIGURED');

    const holiday = await this.prisma.holiday.create({
      data: {
        tenantId: branch.organizationId,
        branchId: dto.branchId,
        title: dto.title,
        date: new Date(dto.date),
        description: dto.description,
        createdById: actorUserId,
      },
    });

    await this.onboardingService.markStepCompleted(branch.organizationId, 'HOLIDAYS_CONFIGURED', {
      branchId: dto.branchId,
      holidayId: holiday.id,
    });

    return holiday;
  }

  async findAll(branchId: string) {
    return this.prisma.holiday.findMany({
      where: { branchId },
      orderBy: { date: 'asc' },
    });
  }
}
