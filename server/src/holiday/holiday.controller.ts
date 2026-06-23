import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser, type CurrentUserPayload, Roles } from '../common/decorators';
import { CreateHolidayDto } from './dto';
import { HolidayService } from './holiday.service';

@Controller('holidays')
export class HolidayController {
  constructor(private readonly holidayService: HolidayService) {}

  @Post()
  @Roles(UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  create(@Body() dto: CreateHolidayDto, @CurrentUser() user: CurrentUserPayload) {
    return this.holidayService.create(dto, user.userId);
  }

  @Get()
  findAll(@Query('branchId') branchId: string) {
    return this.holidayService.findAll(branchId);
  }
}
