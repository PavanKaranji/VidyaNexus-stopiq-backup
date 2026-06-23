import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma';
import { AssignCoreStaffDto } from './dto';
import { ONBOARDING_STEPS, type OnboardingStepKey } from './constants';

@Injectable()
export class OnboardingService {
  constructor(private readonly prisma: PrismaService) {}

  async initializeForOrganization(organizationId: string) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
    });

    if (!organization) {
      throw new NotFoundException(`Organization ${organizationId} not found`);
    }

    await this.prisma.$transaction(
      ONBOARDING_STEPS.map((step, index) =>
        this.prisma.onboardingStep.upsert({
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
        }),
      ),
    );

    return this.getStatus(organizationId);
  }

  async getStatus(organizationId: string) {
    const steps = await this.prisma.onboardingStep.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'asc' },
    });

    const totalSteps = ONBOARDING_STEPS.length;
    const completedSteps = steps.filter((step) => step.status === 'COMPLETED').length;
    const nextStep =
      ONBOARDING_STEPS.find((step) => !steps.some((item) => item.key === step.key && item.status === 'COMPLETED')) ??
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

  async ensureStepReady(organizationId: string, targetKey: OnboardingStepKey) {
    const targetIndex = ONBOARDING_STEPS.findIndex((step) => step.key === targetKey);

    if (targetIndex <= 0) {
      return;
    }

    const requiredSteps = ONBOARDING_STEPS.slice(0, targetIndex);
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
      throw new BadRequestException(
        `Onboarding order violation. Complete these steps first: ${missing.join(', ')}`,
      );
    }
  }

  async markStepCompleted(
    organizationId: string,
    key: OnboardingStepKey,
    metadata?: Record<string, unknown>,
  ) {
    const definition = ONBOARDING_STEPS.find((step) => step.key === key);
    if (!definition) {
      throw new BadRequestException(`Unsupported onboarding step ${key}`);
    }

    const serializedMetadata = (metadata ?? undefined) as Prisma.InputJsonValue | undefined;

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

  async assignCoreStaff(dto: AssignCoreStaffDto) {
    await this.ensureStepReady(dto.organizationId, 'ROLE_ASSIGNMENT_COMPLETED');

    const branch = await this.prisma.branch.findFirst({
      where: {
        id: dto.branchId,
        organizationId: dto.organizationId,
      },
    });

    if (!branch) {
      throw new NotFoundException('Branch not found for organization');
    }

    const principal = await this.upsertProvisionedUser({
      organizationId: dto.organizationId,
      branchId: dto.branchId,
      role: UserRole.PRINCIPAL,
      ...dto.principal,
    });

    const accountant = await this.upsertProvisionedUser({
      organizationId: dto.organizationId,
      branchId: dto.branchId,
      role: UserRole.ACCOUNTANT,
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

  private async upsertProvisionedUser(input: {
    organizationId: string;
    branchId: string;
    name: string;
    email: string;
    phone?: string;
    role: UserRole;
  }) {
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
}
