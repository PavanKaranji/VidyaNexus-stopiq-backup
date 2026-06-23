import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateAssignmentDto, UpdateAssignmentDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';

@Injectable()
export class AssignmentService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateAssignmentDto, user: CurrentUserPayload) {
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

    async findAll(user: CurrentUserPayload, classSectionId?: string) {
        // Parents/Students should only see published unless teacher
        const isTeacherOrAdmin = ['TEACHER', 'PRINCIPAL', 'ORG_ADMIN'].includes(user.role);
        
        return this.prisma.assignment.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
                ...( !isTeacherOrAdmin ? { status: 'PUBLISHED' } : {})
            },
            include: { subject: true, createdBy: { select: { name: true } } },
            orderBy: { dueDate: 'desc' },
        });
    }

    async findOne(id: string, user: CurrentUserPayload) {
        const assignment = await this.prisma.assignment.findUnique({
            where: { id, tenantId: user.tenantId },
            include: { subject: true, classSection: true }
        });
        if (!assignment) throw new NotFoundException('Assignment not found');
        return assignment;
    }

    async update(id: string, dto: UpdateAssignmentDto, user: CurrentUserPayload) {
        const assignment = await this.findOne(id, user);
        
        if (assignment.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new ForbiddenException('You can only edit assignments you created');
        }

        return this.prisma.assignment.update({
            where: { id },
            data: {
                ...dto,
                ...(dto.dueDate && { dueDate: new Date(dto.dueDate) })
            }
        });
    }

    async remove(id: string, user: CurrentUserPayload) {
        const assignment = await this.findOne(id, user);

        if (assignment.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new ForbiddenException('You can only delete assignments you created');
        }

        return this.prisma.assignment.delete({
            where: { id }
        });
    }
}
