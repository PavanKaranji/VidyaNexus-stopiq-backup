import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from '../common/decorators';
import { UpsertTimetableDto } from './dto';
import { TimetableService } from './timetable.service';

@Controller('timetable')
export class TimetableController {
  constructor(private readonly timetableService: TimetableService) {}

  @Post()
  @Roles(UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  upsert(@Body() dto: UpsertTimetableDto) {
    return this.timetableService.upsert(dto);
  }

  @Get()
  findAll(
    @Query('classSectionId') classSectionId?: string,
    @Query('teacherId') teacherId?: string,
  ) {
    return this.timetableService.findAll({ classSectionId, teacherId });
  }
}
