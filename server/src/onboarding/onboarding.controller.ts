import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from '../common/decorators';
import { AssignCoreStaffDto, SeedOnboardingStepsDto } from './dto';
import { OnboardingService } from './onboarding.service';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post('seed')
  @Roles(UserRole.SUPER_ADMIN)
  initialize(@Body() dto: SeedOnboardingStepsDto) {
    return this.onboardingService.initializeForOrganization(dto.organizationId);
  }

  @Get(':organizationId')
  @Roles(UserRole.SUPER_ADMIN, UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  getStatus(@Param('organizationId') organizationId: string) {
    return this.onboardingService.getStatus(organizationId);
  }

  @Post('assign-core-staff')
  @Roles(UserRole.SUPER_ADMIN)
  assignCoreStaff(@Body() dto: AssignCoreStaffDto) {
    return this.onboardingService.assignCoreStaff(dto);
  }
}
