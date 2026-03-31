import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateMemoDto } from './dto';

@Injectable()
export class MemoService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateMemoDto, senderId: string) {
        // Create memo with recipients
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

    async findAll(userId: string, role: string) {
        // If admin/principal, show all memos they sent
        // Otherwise, show only memos where user is a recipient
        if (role === 'ADMIN' || role === 'PRINCIPAL' || role === 'SUPER_ADMIN') {
            return this.prisma.memo.findMany({
                where: { senderId: userId },
                include: {
                    recipients: { include: { user: true } },
                },
                orderBy: { createdAt: 'desc' },
            });
        }

        // Show memos where user is recipient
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

    async findOne(id: string) {
        const memo = await this.prisma.memo.findUnique({
            where: { id },
            include: {
                sender: true,
                recipients: { include: { user: true } },
            },
        });
        if (!memo) {
            throw new NotFoundException(`Memo with ID ${id} not found`);
        }
        return memo;
    }

    async acknowledge(memoId: string, userId: string) {
        const recipient = await this.prisma.memoRecipient.findUnique({
            where: {
                memoId_userId: { memoId, userId },
            },
        });

        if (!recipient) {
            throw new NotFoundException('You are not a recipient of this memo');
        }

        return this.prisma.memoRecipient.update({
            where: { id: recipient.id },
            data: { acknowledgedAt: new Date() },
            include: { memo: true },
        });
    }

    async getAcknowledgementStatus(memoId: string) {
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

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.memo.delete({ where: { id } });
    }
}
