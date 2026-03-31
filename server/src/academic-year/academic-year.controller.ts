import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { AcademicYearService } from './academic-year.service';
import { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto';
import { Roles, CurrentUser, CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('academic-years')
export class AcademicYearController {
    constructor(private readonly academicYearService: AcademicYearService) { }

    @Post()
    @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
    create(@Body() dto: CreateAcademicYearDto) {
        return this.academicYearService.create(dto);
    }

    @Get()
    findAll(@Query('branchId') branchId: string) {
        return this.academicYearService.findAll(branchId);
    }

    @Get('active')
    findActive(@Query('branchId') branchId: string) {
        return this.academicYearService.findActive(branchId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.academicYearService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
    update(@Param('id') id: string, @Body() dto: UpdateAcademicYearDto) {
        return this.academicYearService.update(id, dto);
    }

    @Post(':id/activate')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
    activate(@Param('id') id: string) {
        return this.academicYearService.activate(id);
    }

    @Post(':id/deactivate')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
    deactivate(@Param('id') id: string) {
        return this.academicYearService.deactivate(id);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN)
    remove(@Param('id') id: string) {
        return this.academicYearService.remove(id);
    }
}
