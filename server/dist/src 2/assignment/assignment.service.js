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
exports.AssignmentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let AssignmentService = class AssignmentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, user) {
        return this.prisma.assignment.create({
            data: {
                ...dto,
                dueDate: new Date(dto.dueDate),
                tenantId: user.tenantId,
                createdById: user.userId,
            },
            include: { subject: true, classSection: true }
        });
    }
    async findAll(user, classSectionId) {
        const isTeacherOrAdmin = ['TEACHER', 'PRINCIPAL', 'ORG_ADMIN'].includes(user.role);
        return this.prisma.assignment.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
                ...(!isTeacherOrAdmin ? { status: 'PUBLISHED' } : {})
            },
            include: { subject: true, createdBy: { select: { name: true } } },
            orderBy: { dueDate: 'desc' },
        });
    }
    async findOne(id, user) {
        const assignment = await this.prisma.assignment.findUnique({
            where: { id, tenantId: user.tenantId },
            include: { subject: true, classSection: true }
        });
        if (!assignment)
            throw new common_1.NotFoundException('Assignment not found');
        return assignment;
    }
    async update(id, dto, user) {
        const assignment = await this.findOne(id, user);
        if (assignment.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new common_1.ForbiddenException('You can only edit assignments you created');
        }
        return this.prisma.assignment.update({
            where: { id },
            data: {
                ...dto,
                ...(dto.dueDate && { dueDate: new Date(dto.dueDate) })
            }
        });
    }
    async remove(id, user) {
        const assignment = await this.findOne(id, user);
        if (assignment.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new common_1.ForbiddenException('You can only delete assignments you created');
        }
        return this.prisma.assignment.delete({
            where: { id }
        });
    }
};
exports.AssignmentService = AssignmentService;
exports.AssignmentService = AssignmentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AssignmentService);
//# sourceMappingURL=assignment.service.js.map