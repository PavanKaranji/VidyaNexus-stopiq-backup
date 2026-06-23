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
exports.MarkService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let MarkService = class MarkService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async upsertMarks(dto, user) {
        const operations = dto.marks.map((mark) => this.prisma.mark.upsert({
            where: {
                studentId_subjectId_examType: {
                    studentId: mark.studentId,
                    subjectId: mark.subjectId,
                    examType: mark.examType,
                }
            },
            update: {
                marks: mark.marks,
                createdById: user.userId,
            },
            create: {
                tenantId: user.tenantId,
                studentId: mark.studentId,
                classSectionId: mark.classSectionId,
                subjectId: mark.subjectId,
                examType: mark.examType,
                marks: mark.marks,
                createdById: user.userId,
            }
        }));
        return this.prisma.$transaction(operations);
    }
    async getScorecard(studentId, user) {
        return this.prisma.mark.findMany({
            where: {
                tenantId: user.tenantId,
                studentId,
            },
            include: {
                subject: { select: { name: true, code: true } },
                createdBy: { select: { name: true } },
            },
            orderBy: [
                { subject: { name: 'asc' } },
                { examType: 'asc' }
            ]
        });
    }
    async getClassMarks(classSectionId, examType, user) {
        return this.prisma.mark.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
                ...(examType ? { examType } : {})
            },
            include: {
                student: { select: { id: true, fullName: true, admissionNo: true } },
                subject: { select: { id: true, name: true } }
            }
        });
    }
};
exports.MarkService = MarkService;
exports.MarkService = MarkService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], MarkService);
//# sourceMappingURL=mark.service.js.map