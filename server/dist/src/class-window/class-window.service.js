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
exports.ClassWindowService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let ClassWindowService = class ClassWindowService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, actorUserId) {
        const entryDate = new Date(dto.date);
        const schoolClass = await this.prisma.classSection.findUnique({
            where: { id: dto.classSectionId },
            include: {
                academicYear: { include: { branch: true } },
            },
        });
        if (!schoolClass) {
            throw new common_1.NotFoundException('Class not found');
        }
        if (!schoolClass.classTeacherId || schoolClass.classTeacherId !== actorUserId) {
            throw new common_1.ForbiddenException('Only the assigned class teacher can create class window entries');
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
            throw new common_1.BadRequestException('No timetable slot exists for this class, day, and period');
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
    async findByClass(classSectionId, date) {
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
    async findForParent(query, parentUserId) {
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
            throw new common_1.NotFoundException('Student not found');
        }
        const parentMatches = student.parentUserId === parentUserId ||
            student.guardians.some((guardian) => guardian.phone && guardian.phone === parentUser?.phone);
        if (!parentMatches) {
            throw new common_1.ForbiddenException('You do not have access to this student');
        }
        const activeEnrollment = student.enrollments[0];
        if (!activeEnrollment) {
            return [];
        }
        return this.findByClass(activeEnrollment.classSectionId, query.date);
    }
    resolveDayOfWeek(date) {
        const jsDay = date.getDay();
        return jsDay === 0 ? 7 : jsDay;
    }
    dayRange(date) {
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(end.getDate() + 1);
        return { start, end };
    }
};
exports.ClassWindowService = ClassWindowService;
exports.ClassWindowService = ClassWindowService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ClassWindowService);
//# sourceMappingURL=class-window.service.js.map