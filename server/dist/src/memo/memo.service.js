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
exports.MemoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let MemoService = class MemoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, senderId) {
        const memo = await this.prisma.memo.create({
            data: {
                title: dto.title,
                content: dto.content,
                senderId,
                priority: dto.priority || 'NORMAL',
                recipients: {
                    create: dto.recipientIds.map(userId => ({ userId })),
                },
            },
            include: {
                sender: true,
                recipients: { include: { user: true } },
            },
        });
        return memo;
    }
    async findAll(userId, role) {
        if (role === 'ADMIN' || role === 'PRINCIPAL' || role === 'SUPER_ADMIN') {
            return this.prisma.memo.findMany({
                where: { senderId: userId },
                include: {
                    recipients: { include: { user: true } },
                },
                orderBy: { createdAt: 'desc' },
            });
        }
        const recipientRecords = await this.prisma.memoRecipient.findMany({
            where: { userId },
            include: {
                memo: { include: { sender: true } },
            },
            orderBy: { memo: { createdAt: 'desc' } },
        });
        return recipientRecords.map(r => ({
            ...r.memo,
            acknowledged: !!r.acknowledgedAt,
            acknowledgedAt: r.acknowledgedAt,
        }));
    }
    async findOne(id) {
        const memo = await this.prisma.memo.findUnique({
            where: { id },
            include: {
                sender: true,
                recipients: { include: { user: true } },
            },
        });
        if (!memo) {
            throw new common_1.NotFoundException(`Memo with ID ${id} not found`);
        }
        return memo;
    }
    async acknowledge(memoId, userId) {
        const recipient = await this.prisma.memoRecipient.findUnique({
            where: {
                memoId_userId: { memoId, userId },
            },
        });
        if (!recipient) {
            throw new common_1.NotFoundException('You are not a recipient of this memo');
        }
        return this.prisma.memoRecipient.update({
            where: { id: recipient.id },
            data: { acknowledgedAt: new Date() },
            include: { memo: true },
        });
    }
    async getAcknowledgementStatus(memoId) {
        const memo = await this.findOne(memoId);
        const recipients = memo.recipients;
        const acknowledged = recipients.filter(r => r.acknowledgedAt);
        const pending = recipients.filter(r => !r.acknowledgedAt);
        return {
            total: recipients.length,
            acknowledged: acknowledged.length,
            pending: pending.length,
            percentComplete: recipients.length > 0
                ? Math.round((acknowledged.length / recipients.length) * 100)
                : 0,
            acknowledgedUsers: acknowledged.map(r => ({
                userId: r.userId,
                name: r.user.name,
                acknowledgedAt: r.acknowledgedAt,
            })),
            pendingUsers: pending.map(r => ({
                userId: r.userId,
                name: r.user.name,
            })),
        };
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.memo.delete({ where: { id } });
    }
};
exports.MemoService = MemoService;
exports.MemoService = MemoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], MemoService);
//# sourceMappingURL=memo.service.js.map