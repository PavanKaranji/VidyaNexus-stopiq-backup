import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser, type CurrentUserPayload, Roles } from '../common/decorators';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';
import { FeeConfigService } from './fee-config.service';

@Controller('fees')
export class FeeConfigController {
  constructor(private readonly feeConfigService: FeeConfigService) {}

  @Post()
  @Roles(UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
  create(@Body() dto: CreateFeeConfigDto, @CurrentUser() user: CurrentUserPayload) {
    return this.feeConfigService.create(dto, user.userId);
  }

  @Get()
  @Roles(UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  findAll(@Query('branchId') branchId: string) {
    return this.feeConfigService.findAll(branchId);
  }

  @Patch(':id')
  @Roles(UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateFeeConfigDto) {
    return this.feeConfigService.update(id, dto);
  }
}
