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
exports.ClassesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
const onboarding_1 = require("../onboarding");
let ClassesService = class ClassesService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async create(dto) {
        const normalizedSection = dto.section.trim().toUpperCase();
        if (!/^[A-Z]$/.test(normalizedSection)) {
            throw new common_1.BadRequestException('Section must be a single letter between A and Z');
        }
        const academicYear = await this.prisma.academicYear.findUnique({
            where: { id: dto.academicYearId },
            include: { branch: true },
        });
        if (!academicYear) {
            throw new common_1.NotFoundException('Academic year not found');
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
        await this.onboardingService.markStepCompleted(academicYear.branch.organizationId, 'CLASSES_CONFIGURED', {
            academicYearId: dto.academicYearId,
            classId: schoolClass.id,
        });
        return schoolClass;
    }
    async findAll(filters) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Class not found');
        }
        return schoolClass;
    }
    async update(id, dto) {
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
};
exports.ClassesService = ClassesService;
exports.ClassesService = ClassesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], ClassesService);
//# sourceMappingURL=classes.service.js.map