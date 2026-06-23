import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser, type CurrentUserPayload, Roles } from '../common/decorators';
import { ClassWindowService } from './class-window.service';
import { CreateClassWindowEntryDto, ParentClassWindowQueryDto } from './dto';

@Controller('class-window')
export class ClassWindowController {
  constructor(private readonly classWindowService: ClassWindowService) {}

  @Post()
  @Roles(UserRole.TEACHER)
  create(@Body() dto: CreateClassWindowEntryDto, @CurrentUser() user: CurrentUserPayload) {
    return this.classWindowService.create(dto, user.userId);
  }

  @Get()
  @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  findByClass(@Query('classSectionId') classSectionId: string, @Query('date') date?: string) {
    return this.classWindowService.findByClass(classSectionId, date);
  }

  @Get('parent-view')
  @Roles(UserRole.PARENT)
  findForParent(
    @Query() query: ParentClassWindowQueryDto,
    @CurrentUser() user: CurrentUserPayload,
  ) {
    return this.classWindowService.findForParent(query, user.userId);
  }
}
