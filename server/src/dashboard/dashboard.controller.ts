import { Controller, Get, Logger, UnauthorizedException, UseGuards, Req } from '@nestjs/common';
import { CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { DashboardService } from './dashboard.service';
import { TenantGuard, JwtAuthGuard } from '../common/guards';
import type { Request } from 'express';

@Controller('dashboard')
@UseGuards(JwtAuthGuard, TenantGuard)
export class DashboardController {
  private readonly logger = new Logger(DashboardController.name);

  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  async getStats(@CurrentUser() user: CurrentUserPayload, @Req() req: Request) {
    const tenantId = req['tenantId'] as string;

    if (!tenantId) {
      throw new UnauthorizedException('Tenant context not found for current request');
    }

    this.logger.log(
      `Dashboard stats requested by user=${(user as any).sub || user.userId} role=${user.role} tenant=${tenantId}`,
    );
    return this.dashboardService.getStats(tenantId, user.role, (user as any).sub || user.userId);
  }
}
