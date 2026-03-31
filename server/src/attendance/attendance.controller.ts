import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { MarkAttendanceDto, BulkAttendanceDto } from './dto';
import { Roles, CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('attendance')
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) { }

    @Post()
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL)
    markAttendance(
        @Body() dto: MarkAttendanceDto,
        @CurrentUser() user: CurrentUserPayload,
    ) {
        return this.attendanceService.markAttendance(dto, user.userId);
    }

    @Post('bulk')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL)
    markBulkAttendance(
        @Body() dto: BulkAttendanceDto,
        @CurrentUser() user: CurrentUserPayload,
    ) {
        return this.attendanceService.markBulkAttendance(dto, user.userId);
    }

    @Get('by-date')
    findByDate(
        @Query('academicYearId') academicYearId: string,
        @Query('classSectionId') classSectionId: string,
        @Query('date') date: string,
    ) {
        return this.attendanceService.findByDate(academicYearId, classSectionId, date);
    }

    @Get('student/:studentId')
    findByStudent(
        @Param('studentId') studentId: string,
        @Query('academicYearId') academicYearId?: string,
    ) {
        return this.attendanceService.findByStudent(studentId, academicYearId);
    }

    @Get('summary/:studentId')
    getSummary(
        @Param('studentId') studentId: string,
        @Query('academicYearId') academicYearId: string,
    ) {
        return this.attendanceService.getAttendanceSummary(studentId, academicYearId);
    }
}
