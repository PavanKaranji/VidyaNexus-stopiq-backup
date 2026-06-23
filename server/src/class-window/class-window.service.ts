import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateClassWindowEntryDto, ParentClassWindowQueryDto } from './dto';

@Injectable()
export class ClassWindowService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateClassWindowEntryDto, actorUserId: string) {
    const entryDate = new Date(dto.date);
    const schoolClass = await this.prisma.classSection.findUnique({
      where: { id: dto.classSectionId },
      include: {
        academicYear: { include: { branch: true } },
      },
    });

    if (!schoolClass) {
      throw new NotFoundException('Class not found');
    }

    if (!schoolClass.classTeacherId || schoolClass.classTeacherId !== actorUserId) {
      throw new ForbiddenException('Only the assigned class teacher can create class window entries');
    }

    const dayOfWeek = this.resolveDayOfWeek(entryDate);
    const timetableSlot = await this.prisma.timetable.findFirst({
      where: {
        classSectionId: dto.classSectionId,
        dayOfWeek,
        periodNumber: dto.periodNumber,
      },
    });

    if (!timetableSlot) {
      throw new BadRequestException('No timetable slot exists for this class, day, and period');
    }

    return this.prisma.classWindowEntry.create({
      data: {
        tenantId: schoolClass.academicYear.branch.organizationId,
        branchId: schoolClass.academicYear.branchId,
        classSectionId: dto.classSectionId,
        date: entryDate,
        periodNumber: dto.periodNumber,
        subject: timetableSlot.subject,
        description: dto.description,
        createdById: actorUserId,
      },
      include: {
        createdBy: true,
        classSection: { include: { grade: true } },
      },
    });
  }

  async findByClass(classSectionId: string, date?: string) {
    const targetDate = date ? new Date(date) : new Date();
    const { start, end } = this.dayRange(targetDate);

    return this.prisma.classWindowEntry.findMany({
      where: {
        classSectionId,
        date: {
          gte: start,
          lt: end,
        },
      },
      include: {
        createdBy: true,
      },
      orderBy: { periodNumber: 'asc' },
    });
  }

  async findForParent(query: ParentClassWindowQueryDto, parentUserId: string) {
    const parentUser = await this.prisma.user.findUnique({
      where: { id: parentUserId },
    });

    const student = await this.prisma.student.findUnique({
      where: { id: query.studentId },
      include: {
        parentUser: true,
        enrollments: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        guardians: true,
      },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    const parentMatches =
      student.parentUserId === parentUserId ||
      student.guardians.some((guardian) => guardian.phone && guardian.phone === parentUser?.phone);

    if (!parentMatches) {
      throw new ForbiddenException('You do not have access to this student');
    }

    const activeEnrollment = student.enrollments[0];
    if (!activeEnrollment) {
      return [];
    }

    return this.findByClass(activeEnrollment.classSectionId, query.date);
  }

  private resolveDayOfWeek(date: Date) {
    const jsDay = date.getDay();
    return jsDay === 0 ? 7 : jsDay;
  }

  private dayRange(date: Date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    return { start, end };
  }
}
