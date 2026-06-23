import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from '../common/decorators';
import { CreateClassDto, UpdateClassDto } from './dto';
import { ClassesService } from './classes.service';

@Controller('classes')
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Post()
  @Roles(UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  create(@Body() dto: CreateClassDto) {
    return this.classesService.create(dto);
  }

  @Get()
  findAll(
    @Query('academicYearId') academicYearId?: string,
    @Query('branchId') branchId?: string,
  ) {
    return this.classesService.findAll({ academicYearId, branchId });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.classesService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateClassDto) {
    return this.classesService.update(id, dto);
  }
}
