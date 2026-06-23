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
exports.LeaveRequestService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let LeaveRequestService = class LeaveRequestService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, user) {
        return this.prisma.leaveRequest.create({
            data: {
                ...dto,
                fromDate: new Date(dto.fromDate),
                toDate: new Date(dto.toDate),
                tenantId: user.tenantId,
                userId: user.userId,
            }
        });
    }
    async findAllForUser(user) {
        return this.prisma.leaveRequest.findMany({
            where: { tenantId: user.tenantId, userId: user.userId },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findAllForTenant(user) {
        return this.prisma.leaveRequest.findMany({
            where: { tenantId: user.tenantId },
            include: { user: { select: { name: true, role: true } } },
            orderBy: { createdAt: 'desc' }
        });
    }
    async updateStatus(id, dto, user) {
        const leave = await this.prisma.leaveRequest.findUnique({
            where: { id, tenantId: user.tenantId }
        });
        if (!leave)
            throw new common_1.NotFoundException('Leave request not found');
        return this.prisma.leaveRequest.update({
            where: { id },
            data: {
                status: dto.status,
                approvedById: user.userId
            }
        });
    }
};
exports.LeaveRequestService = LeaveRequestService;
exports.LeaveRequestService = LeaveRequestService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], LeaveRequestService);
//# sourceMappingURL=leave-request.service.js.map