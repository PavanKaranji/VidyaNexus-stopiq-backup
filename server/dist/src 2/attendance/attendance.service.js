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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let AttendanceService = class AttendanceService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async markAttendance(dto, markedById) {
        const academicYear = await this.prisma.academicYear.findUnique({
            where: { id: dto.academicYearId },
        });
        if (!academicYear?.isActive) {
            throw new common_1.BadRequestException('Cannot mark attendance for inactive academic year');
        }
        return this.prisma.attendance.upsert({
            where: {
                studentId_date: {
                    studentId: dto.studentId,
                    date: new Date(dto.date),
                },
            },
            update: {
                status: dto.status,
                notes: dto.notes,
                markedById,
            },
            create: {
                studentId: dto.studentId,
                academicYearId: dto.academicYearId,
                classSectionId: dto.classSectionId,
                date: new Date(dto.date),
                status: dto.status,
                notes: dto.notes,
                markedById,
            },
            include: { student: true },
        });
    }
    async markBulkAttendance(dto, markedById) {
        const academicYear = await this.prisma.academicYear.findUnique({
            where: { id: dto.academicYearId },
        });
        if (!academicYear?.isActive) {
            throw new common_1.BadRequestException('Cannot mark attendance for inactive academic year');
        }
        return this.prisma.$transaction(async (tx) => {
            const results = [];
            for (const record of dto.records) {
                const attendance = await tx.attendance.upsert({
                    where: {
                        studentId_date: {
                            studentId: record.studentId,
                            date: new Date(dto.date),
                        },
                    },
                    update: {
                        status: record.status,
                        markedById,
                    },
                    create: {
                        studentId: record.studentId,
                        academicYearId: dto.academicYearId,
                        classSectionId: dto.classSectionId,
                        date: new Date(dto.date),
                        status: record.status,
                        markedById,
                    },
                });
                results.push(attendance);
            }
            return {
                message: `Marked attendance for ${results.length} students`,
                count: results.length,
            };
        });
    }
    async findByDate(academicYearId, classSectionId, date) {
        return this.prisma.attendance.findMany({
            where: {
                academicYearId,
                classSectionId,
                date: new Date(date),
            },
            include: { student: true },
            orderBy: { student: { fullName: 'asc' } },
        });
    }
    async findByStudent(studentId, academicYearId) {
        return this.prisma.attendance.findMany({
            where: {
                studentId,
                academicYearId: academicYearId || undefined,
            },
            orderBy: { date: 'desc' },
            take: 60,
        });
    }
    async getAttendanceSummary(studentId, academicYearId) {
        const records = await this.prisma.attendance.groupBy({
            by: ['status'],
            where: { studentId, academicYearId },
            _count: { status: true },
        });
        const summary = {
            present: 0,
            absent: 0,
            total: 0,
            percentage: 0,
        };
        records.forEach(r => {
            if (r.status === 'PRESENT')
                summary.present = r._count.status;
            if (r.status === 'ABSENT')
                summary.absent = r._count.status;
            summary.total += r._count.status;
        });
        summary.percentage = summary.total > 0
            ? Math.round((summary.present / summary.total) * 100)
            : 0;
        return summary;
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map