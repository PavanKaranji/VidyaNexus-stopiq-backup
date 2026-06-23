import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { OnboardingService } from '../onboarding';
import { CreateClassDto, UpdateClassDto } from './dto';

@Injectable()
export class ClassesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly onboardingService: OnboardingService,
  ) {}

  async create(dto: CreateClassDto) {
    const normalizedSection = dto.section.trim().toUpperCase();
    if (!/^[A-Z]$/.test(normalizedSection)) {
      throw new BadRequestException('Section must be a single letter between A and Z');
    }

    const academicYear = await this.prisma.academicYear.findUnique({
      where: { id: dto.academicYearId },
      include: { branch: true },
    });

    if (!academicYear) {
      throw new NotFoundException('Academic year not found');
    }

    await this.onboardingService.ensureStepReady(academicYear.branch.organizationId, 'CLASSES_CONFIGURED');

    const gradeLabel = String(dto.grade);
    let grade = await this.prisma.grade.findFirst({
      where: {
        tenantId: academicYear.branch.organizationId,
        syllabusType: academicYear.branch.syllabusType,
        label: gradeLabel,
      },
    });

    if (!grade) {
      grade = await this.prisma.grade.create({
        data: {
          tenantId: academicYear.branch.organizationId,
          syllabusType: academicYear.branch.syllabusType,
          label: gradeLabel,
          displayOrder: dto.grade,
        },
      });
    }

    const schoolClass = await this.prisma.classSection.create({
      data: {
        tenantId: academicYear.branch.organizationId,
        academicYearId: dto.academicYearId,
        gradeId: grade.id,
        section: normalizedSection,
        classCode: `${gradeLabel}-${normalizedSection}`,
        classTeacherId: dto.classTeacherId,
      },
      include: {
        grade: true,
        classTeacher: true,
        academicYear: { include: { branch: true } },
      },
    });

    await this.onboardingService.markStepCompleted(
      academicYear.branch.organizationId,
      'CLASSES_CONFIGURED',
      {
        academicYearId: dto.academicYearId,
        classId: schoolClass.id,
      },
    );

    return schoolClass;
  }

  async findAll(filters: { academicYearId?: string; branchId?: string }) {
    return this.prisma.classSection.findMany({
      where: {
        academicYearId: filters.academicYearId,
        academicYear: filters.branchId ? { branchId: filters.branchId } : undefined,
      },
      include: {
        grade: true,
        classTeacher: true,
        academicYear: { include: { branch: true } },
        _count: { select: { students: true, dailyTimetable: true, classWindowEntries: true } },
      },
      orderBy: [{ grade: { displayOrder: 'asc' } }, { section: 'asc' }],
    });
  }

  async findOne(id: string) {
    const schoolClass = await this.prisma.classSection.findUnique({
      where: { id },
      include: {
        grade: true,
        classTeacher: true,
        academicYear: { include: { branch: true } },
        dailyTimetable: { orderBy: [{ dayOfWeek: 'asc' }, { periodNumber: 'asc' }] },
      },
    });

    if (!schoolClass) {
      throw new NotFoundException('Class not found');
    }

    return schoolClass;
  }

  async update(id: string, dto: UpdateClassDto) {
    await this.findOne(id);

    return this.prisma.classSection.update({
      where: { id },
      data: {
        classTeacherId: dto.classTeacherId,
      },
      include: {
        grade: true,
        classTeacher: true,
        academicYear: { include: { branch: true } },
      },
    });
  }
}
