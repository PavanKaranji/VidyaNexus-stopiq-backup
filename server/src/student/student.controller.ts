import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto, EnrollStudentDto, UpdateStudentDto, PromoteStudentsDto } from './dto';
import { Roles } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    @Post()
    @Roles(UserRole.ADMIN, UserRole.PRINCIPAL)
    create(@Body() dto: CreateStudentDto) {
        return this.studentService.create(dto);
    }

    @Get()
    findAll(
        @Query('academicYearId') academicYearId?: string,
        @Query('classSectionId') classSectionId?: string,
    ) {
        return this.studentService.findAll(academicYearId, classSectionId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.studentService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.ADMIN, UserRole.PRINCIPAL)
    update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
        return this.studentService.update(id, dto);
    }

    @Post('enroll')
    @Roles(UserRole.ADMIN, UserRole.PRINCIPAL)
    enroll(@Body() dto: EnrollStudentDto) {
        return this.studentService.enroll(dto);
    }

    @Post('promote')
    @Roles(UserRole.ADMIN, UserRole.PRINCIPAL)
    promote(@Body() dto: PromoteStudentsDto) {
        return this.studentService.promote(dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
    remove(@Param('id') id: string) {
        return this.studentService.remove(id);
    }
}
