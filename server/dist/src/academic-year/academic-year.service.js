"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademicYearService = void 0;
const common_1 = require("@nestjs/common");
const onboarding_1 = require("../onboarding");
const prisma_1 = require("../prisma");
let AcademicYearService = class AcademicYearService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async create(dto) {
        const branch = await this.prisma.branch.findUnique({
            where: { id: dto.branchId },
        });
        if (!branch) {
            throw new common_1.NotFoundException(`Branch with ID ${dto.branchId} not found`);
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
    async findAll(branchId) {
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
    async findActive(branchId) {
        const activeYear = await this.prisma.academicYear.findFirst({
            where: { branchId, isActive: true },
            include: {
                branch: true,
                classSections: { include: { grade: true } },
            },
        });
        if (!activeYear) {
            throw new common_1.NotFoundException(`No active academic year found for branch ${branchId}`);
        }
        return activeYear;
    }
    async findOne(id) {
        const year = await this.prisma.academicYear.findUnique({
            where: { id },
            include: {
                branch: true,
                classSections: { include: { grade: true } },
                _count: { select: { enrollments: true, attendances: true, invoices: true } },
            },
        });
        if (!year) {
            throw new common_1.NotFoundException(`Academic year with ID ${id} not found`);
        }
        return year;
    }
    async update(id, dto) {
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
    async activate(id) {
        const year = await this.findOne(id);
        return this.prisma.$transaction(async (tx) => {
            await tx.academicYear.updateMany({
                where: { branchId: year.branchId, isActive: true },
                data: { isActive: false },
            });
            return tx.academicYear.update({
                where: { id },
                data: { isActive: true },
                include: { branch: true },
            });
        });
    }
    async deactivate(id) {
        await this.findOne(id);
        return this.prisma.academicYear.update({
            where: { id },
            data: { isActive: false },
            include: { branch: true },
        });
    }
    async remove(id) {
        const year = await this.findOne(id);
        if (year.isActive) {
            throw new common_1.BadRequestException('Cannot delete an active academic year');
        }
        const hasData = await this.prisma.studentEnrollment.count({
            where: { academicYearId: id },
        });
        if (hasData > 0) {
            throw new common_1.BadRequestException('Cannot delete academic year with student enrollments. Archive it instead.');
        }
        return this.prisma.academicYear.delete({ where: { id } });
    }
};
exports.AcademicYearService = AcademicYearService;
exports.AcademicYearService = AcademicYearService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], AcademicYearService);
//# sourceMappingURL=academic-year.service.js.map