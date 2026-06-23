import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateLeaveRequestDto, UpdateLeaveStatusDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';

@Injectable()
export class LeaveRequestService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateLeaveRequestDto, user: CurrentUserPayload) {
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

    async findAllForUser(user: CurrentUserPayload) {
        return this.prisma.leaveRequest.findMany({
            where: { tenantId: user.tenantId, userId: user.userId },
            orderBy: { createdAt: 'desc' }
        });
    }

    async findAllForTenant(user: CurrentUserPayload) {
        // Principals / Admins see all leaves
        return this.prisma.leaveRequest.findMany({
            where: { tenantId: user.tenantId },
            include: { user: { select: { name: true, role: true } } },
            orderBy: { createdAt: 'desc' }
        });
    }

    async updateStatus(id: string, dto: UpdateLeaveStatusDto, user: CurrentUserPayload) {
        const leave = await this.prisma.leaveRequest.findUnique({
            where: { id, tenantId: user.tenantId }
        });

        if (!leave) throw new NotFoundException('Leave request not found');

        return this.prisma.leaveRequest.update({
            where: { id },
            data: {
                status: dto.status,
                approvedById: user.userId
            }
        });
    }
}
