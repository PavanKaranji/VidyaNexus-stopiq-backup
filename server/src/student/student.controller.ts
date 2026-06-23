import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto, EnrollStudentDto, UpdateStudentDto, PromoteStudentsDto } from './dto';
import { Roles, CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    @Post()
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL)
    create(@Body() dto: CreateStudentDto) {
        return this.studentService.create(dto);
    }

    @Get()
    findAll(
        @Query('academicYearId') academicYearId?: string,
        @Query('classSectionId') classSectionId?: string,
        @CurrentUser() user?: CurrentUserPayload,
    ) {
        return this.studentService.findAll(academicYearId, classSectionId, user?.organizationId);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @CurrentUser() user?: CurrentUserPayload) {
        return this.studentService.findOne(id, user?.organizationId);
    }

    @Patch(':id')
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL)
    update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
        return this.studentService.update(id, dto);
    }

    @Post('enroll')
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL)
    enroll(@Body() dto: EnrollStudentDto) {
        return this.studentService.enroll(dto);
    }

    @Post('promote')
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL)
    promote(@Body() dto: PromoteStudentsDto) {
        return this.studentService.promote(dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN)
    remove(@Param('id') id: string) {
        return this.studentService.remove(id);
    }
}
