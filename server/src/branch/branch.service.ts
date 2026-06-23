import { Injectable, NotFoundException } from '@nestjs/common';
import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateBranchDto, UpdateBranchDto } from './dto';

@Injectable()
export class BranchService {
    constructor(
        private prisma: PrismaService,
        private readonly onboardingService: OnboardingService,
    ) { }

    async create(dto: CreateBranchDto) {
        const branch = await this.prisma.branch.create({
            data: {
                ...dto,
                tenantId: dto.organizationId,
            },
            include: { organization: true, academicYears: true },
        });

        await this.onboardingService.markStepCompleted(dto.organizationId, 'BRANCH_CREATED', {
            branchId: branch.id,
        });

        return branch;
    }

    async findAll(organizationId?: string) {
        return this.prisma.branch.findMany({
            where: organizationId ? { organizationId } : undefined,
            include: {
                organization: true,
                academicYears: { where: { isActive: true } },
                _count: { select: { users: true, assets: true } }
            },
        });
    }

    async findOne(id: string) {
        const branch = await this.prisma.branch.findUnique({
            where: { id },
            include: {
                organization: true,
                academicYears: true,
                _count: { select: { users: true, assets: true } }
            },
        });
        if (!branch) {
            throw new NotFoundException(`Branch with ID ${id} not found`);
        }
        return branch;
    }

    async update(id: string, dto: UpdateBranchDto) {
        await this.findOne(id);
        return this.prisma.branch.update({
            where: { id },
            data: dto,
            include: { organization: true, academicYears: true },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.branch.delete({ where: { id } });
    }
}
