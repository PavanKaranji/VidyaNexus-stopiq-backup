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
exports.OnboardingService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_1 = require("../prisma");
const constants_1 = require("./constants");
let OnboardingService = class OnboardingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async initializeForOrganization(organizationId) {
        const organization = await this.prisma.organization.findUnique({
            where: { id: organizationId },
        });
        if (!organization) {
            throw new common_1.NotFoundException(`Organization ${organizationId} not found`);
        }
        await this.prisma.$transaction(constants_1.ONBOARDING_STEPS.map((step, index) => this.prisma.onboardingStep.upsert({
            where: {
                organizationId_key: {
                    organizationId,
                    key: step.key,
                },
            },
            update: {
                label: step.label,
                status: index === 0 ? 'COMPLETED' : 'PENDING',
                completedAt: index === 0 ? new Date() : null,
            },
            create: {
                tenantId: organizationId,
                organizationId,
                key: step.key,
                label: step.label,
                status: index === 0 ? 'COMPLETED' : 'PENDING',
                completedAt: index === 0 ? new Date() : null,
            },
        })));
        return this.getStatus(organizationId);
    }
    async getStatus(organizationId) {
        const steps = await this.prisma.onboardingStep.findMany({
            where: { organizationId },
            orderBy: { createdAt: 'asc' },
        });
        const totalSteps = constants_1.ONBOARDING_STEPS.length;
        const completedSteps = steps.filter((step) => step.status === 'COMPLETED').length;
        const nextStep = constants_1.ONBOARDING_STEPS.find((step) => !steps.some((item) => item.key === step.key && item.status === 'COMPLETED')) ??
            null;
        return {
            organizationId,
            completedSteps,
            totalSteps,
            progressPercent: Math.round((completedSteps / totalSteps) * 100),
            nextStep,
            steps,
            isSystemUsable: completedSteps >= totalSteps,
        };
    }
    async ensureStepReady(organizationId, targetKey) {
        const targetIndex = constants_1.ONBOARDING_STEPS.findIndex((step) => step.key === targetKey);
        if (targetIndex <= 0) {
            return;
        }
        const requiredSteps = constants_1.ONBOARDING_STEPS.slice(0, targetIndex);
        const completed = await this.prisma.onboardingStep.findMany({
            where: {
                organizationId,
                key: { in: requiredSteps.map((step) => step.key) },
                status: 'COMPLETED',
            },
        });
        if (completed.length !== requiredSteps.length) {
            const missing = requiredSteps
                .filter((step) => !completed.some((entry) => entry.key === step.key))
                .map((step) => step.label);
            throw new common_1.BadRequestException(`Onboarding order violation. Complete these steps first: ${missing.join(', ')}`);
        }
    }
    async markStepCompleted(organizationId, key, metadata) {
        const definition = constants_1.ONBOARDING_STEPS.find((step) => step.key === key);
        if (!definition) {
            throw new common_1.BadRequestException(`Unsupported onboarding step ${key}`);
        }
        const serializedMetadata = (metadata ?? undefined);
        return this.prisma.onboardingStep.upsert({
            where: {
                organizationId_key: {
                    organizationId,
                    key,
                },
            },
            update: {
                label: definition.label,
                status: 'COMPLETED',
                completedAt: new Date(),
                metadata: serializedMetadata,
            },
            create: {
                tenantId: organizationId,
                organizationId,
                key,
                label: definition.label,
                status: 'COMPLETED',
                completedAt: new Date(),
                metadata: serializedMetadata,
            },
        });
    }
    async assignCoreStaff(dto) {
        await this.ensureStepReady(dto.organizationId, 'ROLE_ASSIGNMENT_COMPLETED');
        const branch = await this.prisma.branch.findFirst({
            where: {
                id: dto.branchId,
                organizationId: dto.organizationId,
            },
        });
        if (!branch) {
            throw new common_1.NotFoundException('Branch not found for organization');
        }
        const principal = await this.upsertProvisionedUser({
            organizationId: dto.organizationId,
            branchId: dto.branchId,
            role: client_1.UserRole.PRINCIPAL,
            ...dto.principal,
        });
        const accountant = await this.upsertProvisionedUser({
            organizationId: dto.organizationId,
            branchId: dto.branchId,
            role: client_1.UserRole.ACCOUNTANT,
            ...dto.accountant,
        });
        await this.markStepCompleted(dto.organizationId, 'ROLE_ASSIGNMENT_COMPLETED', {
            branchId: dto.branchId,
            principalId: principal.id,
            accountantId: accountant.id,
        });
        return {
            principal,
            accountant,
            status: await this.getStatus(dto.organizationId),
        };
    }
    async upsertProvisionedUser(input) {
        const existing = await this.prisma.user.findUnique({
            where: { email: input.email },
        });
        if (existing) {
            return this.prisma.user.update({
                where: { id: existing.id },
                data: {
                    tenantId: input.organizationId,
                    primaryBranchId: input.branchId,
                    role: input.role,
                    name: input.name,
                    phone: input.phone ?? existing.phone,
                    isActive: true,
                },
            });
        }
        return this.prisma.user.create({
            data: {
                tenantId: input.organizationId,
                primaryBranchId: input.branchId,
                name: input.name,
                email: input.email,
                phone: input.phone,
                role: input.role,
            },
        });
    }
};
exports.OnboardingService = OnboardingService;
exports.OnboardingService = OnboardingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], OnboardingService);
//# sourceMappingURL=onboarding.service.js.map