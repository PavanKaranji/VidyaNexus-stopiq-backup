import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto';

@Injectable()
export class AcademicYearService {
    constructor(
        private prisma: PrismaService,
        private readonly onboardingService: OnboardingService,
    ) { }

    async create(dto: CreateAcademicYearDto) {
        // Validate branch exists
        const branch = await this.prisma.branch.findUnique({
            where: { id: dto.branchId },
        });
        if (!branch) {
            throw new NotFoundException(`Branch with ID ${dto.branchId} not found`);
        }

        await this.onboardingService.ensureStepReady(branch.organizationId, 'ACADEMIC_YEAR_CREATED');

        const academicYear = await this.prisma.academicYear.create({
            data: {
                tenantId: branch.organizationId,
                branchId: dto.branchId,
                name: dto.name,
                startDate: new Date(dto.startDate),
                endDate: new Date(dto.endDate),
                isActive: dto.isActive || false,
            },
            include: { branch: true },
        });

        await this.onboardingService.markStepCompleted(branch.organizationId, 'ACADEMIC_YEAR_CREATED', {
            branchId: dto.branchId,
            academicYearId: academicYear.id,
        });

        return academicYear;
    }

    async findAll(branchId: string) {
        return this.prisma.academicYear.findMany({
            where: { branchId },
            include: {
                branch: true,
                _count: {
                    select: { classSections: true, enrollments: true },
                },
            },
            orderBy: { startDate: 'desc' },
        });
    }

    async findActive(branchId: string) {
        const activeYear = await this.prisma.academicYear.findFirst({
            where: { branchId, isActive: true },
            include: {
                branch: true,
                classSections: { include: { grade: true } },
            },
        });
        if (!activeYear) {
            throw new NotFoundException(`No active academic year found for branch ${branchId}`);
        }
        return activeYear;
    }

    async findOne(id: string) {
        const year = await this.prisma.academicYear.findUnique({
            where: { id },
            include: {
                branch: true,
                classSections: { include: { grade: true } },
                _count: { select: { enrollments: true, attendances: true, invoices: true } },
            },
        });
        if (!year) {
            throw new NotFoundException(`Academic year with ID ${id} not found`);
        }
        return year;
    }

    async update(id: string, dto: UpdateAcademicYearDto) {
        await this.findOne(id);
        return this.prisma.academicYear.update({
            where: { id },
            data: {
                name: dto.name,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                endDate: dto.endDate ? new Date(dto.endDate) : undefined,
            },
            include: { branch: true },
        });
    }

    async activate(id: string) {
        const year = await this.findOne(id);

        // Use transaction to ensure only one active year per branch
        return this.prisma.$transaction(async (tx) => {
            // Deactivate all other years in the same branch
            await tx.academicYear.updateMany({
                where: { branchId: year.branchId, isActive: true },
                data: { isActive: false },
            });

            // Activate the selected year
            return tx.academicYear.update({
                where: { id },
                data: { isActive: true },
                include: { branch: true },
            });
        });
    }

    async deactivate(id: string) {
        await this.findOne(id);

        // This makes the year read-only (locked) as per guidelines
        return this.prisma.academicYear.update({
            where: { id },
            data: { isActive: false },
            include: { branch: true },
        });
    }

    async remove(id: string) {
        const year = await this.findOne(id);

        // Prevent deletion of active year
        if (year.isActive) {
            throw new BadRequestException('Cannot delete an active academic year');
        }

        // Check for related data
        const hasData = await this.prisma.studentEnrollment.count({
            where: { academicYearId: id },
        });

        if (hasData > 0) {
            throw new BadRequestException(
                'Cannot delete academic year with student enrollments. Archive it instead.',
            );
        }

        return this.prisma.academicYear.delete({ where: { id } });
    }
}
