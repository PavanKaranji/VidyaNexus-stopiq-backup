import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { UpsertTimetableDto } from './dto';

@Injectable()
export class TimetableService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly onboardingService: OnboardingService,
  ) {}

  async upsert(dto: UpsertTimetableDto) {
    const schoolClass = await this.prisma.classSection.findUnique({
      where: { id: dto.classSectionId },
      include: { academicYear: { include: { branch: true } } },
    });

    if (!schoolClass) {
      throw new NotFoundException('Class not found');
    }

    await this.onboardingService.ensureStepReady(
      schoolClass.academicYear.branch.organizationId,
      'TIMETABLE_CONFIGURED',
    );

    if (!dto.entries.length) {
      throw new BadRequestException('At least one timetable slot is required');
    }

    const duplicateKeys = new Set<string>();
    for (const entry of dto.entries) {
      const key = `${entry.dayOfWeek}-${entry.periodNumber}`;
      if (duplicateKeys.has(key)) {
        throw new BadRequestException(`Duplicate timetable slot ${key}`);
      }
      duplicateKeys.add(key);
    }

    const result = await this.prisma.$transaction(async (tx) => {
      await tx.timetable.deleteMany({
        where: {
          classSectionId: dto.classSectionId,
        },
      });

      return Promise.all(
        dto.entries.map((entry) =>
          tx.timetable.create({
            data: {
              tenantId: schoolClass.academicYear.branch.organizationId,
              branchId: schoolClass.academicYear.branchId,
              classSectionId: dto.classSectionId,
              dayOfWeek: entry.dayOfWeek,
              periodNumber: entry.periodNumber,
              subject: entry.subject,
              teacherId: entry.teacherId,
            },
            include: { teacher: true },
          }),
        ),
      );
    });

    await this.onboardingService.markStepCompleted(
      schoolClass.academicYear.branch.organizationId,
      'TIMETABLE_CONFIGURED',
      {
        classSectionId: dto.classSectionId,
        slots: dto.entries.length,
      },
    );

    return result;
  }

  async findAll(filters: { classSectionId?: string; teacherId?: string }) {
    return this.prisma.timetable.findMany({
      where: {
        classSectionId: filters.classSectionId,
        teacherId: filters.teacherId,
      },
      include: {
        teacher: true,
        classSection: { include: { grade: true, academicYear: true } },
      },
      orderBy: [{ dayOfWeek: 'asc' }, { periodNumber: 'asc' }],
    });
  }
}
