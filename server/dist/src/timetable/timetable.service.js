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
exports.TimetableService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
const onboarding_1 = require("../onboarding");
let TimetableService = class TimetableService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async upsert(dto) {
        const schoolClass = await this.prisma.classSection.findUnique({
            where: { id: dto.classSectionId },
            include: { academicYear: { include: { branch: true } } },
        });
        if (!schoolClass) {
            throw new common_1.NotFoundException('Class not found');
        }
        await this.onboardingService.ensureStepReady(schoolClass.academicYear.branch.organizationId, 'TIMETABLE_CONFIGURED');
        if (!dto.entries.length) {
            throw new common_1.BadRequestException('At least one timetable slot is required');
        }
        const duplicateKeys = new Set();
        for (const entry of dto.entries) {
            const key = `${entry.dayOfWeek}-${entry.periodNumber}`;
            if (duplicateKeys.has(key)) {
                throw new common_1.BadRequestException(`Duplicate timetable slot ${key}`);
            }
            duplicateKeys.add(key);
        }
        const result = await this.prisma.$transaction(async (tx) => {
            await tx.timetable.deleteMany({
                where: {
                    classSectionId: dto.classSectionId,
                },
            });
            return Promise.all(dto.entries.map((entry) => tx.timetable.create({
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
            })));
        });
        await this.onboardingService.markStepCompleted(schoolClass.academicYear.branch.organizationId, 'TIMETABLE_CONFIGURED', {
            classSectionId: dto.classSectionId,
            slots: dto.entries.length,
        });
        return result;
    }
    async findAll(filters) {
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
};
exports.TimetableService = TimetableService;
exports.TimetableService = TimetableService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], TimetableService);
//# sourceMappingURL=timetable.service.js.map