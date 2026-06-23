import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateEventDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';

@Injectable()
export class EventService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateEventDto, user: CurrentUserPayload) {
        return this.prisma.event.create({
            data: {
                ...dto,
                eventDate: new Date(dto.eventDate),
                endDate: dto.endDate ? new Date(dto.endDate) : null,
                tenantId: user.tenantId,
                createdById: user.userId,
            }
        });
    }

    async findAll(user: CurrentUserPayload) {
        return this.prisma.event.findMany({
            where: { tenantId: user.tenantId },
            orderBy: { eventDate: 'asc' }
        });
    }

    async getUpcoming(user: CurrentUserPayload) {
        return this.prisma.event.findMany({
            where: {
                tenantId: user.tenantId,
                eventDate: { gte: new Date() }
            },
            take: 5,
            orderBy: { eventDate: 'asc' }
        });
    }

    async remove(id: string, user: CurrentUserPayload) {
        const event = await this.prisma.event.findUnique({
            where: { id, tenantId: user.tenantId }
        });

        if (!event) throw new NotFoundException('Event not found');

        if (event.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new ForbiddenException('You can only delete your own events');
        }

        return this.prisma.event.delete({ where: { id } });
    }
}
