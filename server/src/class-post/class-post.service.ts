import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateClassPostDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';

@Injectable()
export class ClassPostService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateClassPostDto, user: CurrentUserPayload) {
        return this.prisma.classPost.create({
            data: {
                ...dto,
                tenantId: user.tenantId,
                createdById: user.userId,
            },
            include: { createdBy: { select: { name: true, role: true } } }
        });
    }

    async findAll(classSectionId: string, user: CurrentUserPayload) {
        return this.prisma.classPost.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
            },
            include: {
                createdBy: { select: { name: true, role: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async remove(id: string, user: CurrentUserPayload) {
        const post = await this.prisma.classPost.findUnique({
            where: { id, tenantId: user.tenantId }
        });

        if (!post) throw new NotFoundException('Post not found');

        if (post.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new ForbiddenException('You can only delete your own posts');
        }

        return this.prisma.classPost.delete({ where: { id } });
    }
}
