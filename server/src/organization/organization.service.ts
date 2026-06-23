import { Injectable, NotFoundException } from '@nestjs/common';
import { OnboardingService } from '../onboarding';
import { PrismaService } from '../prisma';
import { CreateOrganizationDto, UpdateOrganizationDto } from './dto';

@Injectable()
export class OrganizationService {
    constructor(
        private prisma: PrismaService,
        private readonly onboardingService: OnboardingService,
    ) { }

    async create(dto: CreateOrganizationDto) {
        const organization = await this.prisma.organization.create({
            data: dto,
            include: { branches: true },
        });

        await this.onboardingService.initializeForOrganization(organization.id);
        return organization;
    }

    async findAll() {
        return this.prisma.organization.findMany({
            include: { branches: true },
        });
    }

    async findOne(id: string) {
        const org = await this.prisma.organization.findUnique({
            where: { id },
            include: { branches: true },
        });
        if (!org) {
            throw new NotFoundException(`Organization with ID ${id} not found`);
        }
        return org;
    }

    async update(id: string, dto: UpdateOrganizationDto) {
        await this.findOne(id);
        return this.prisma.organization.update({
            where: { id },
            data: dto,
            include: { branches: true },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.organization.delete({ where: { id } });
    }
}
