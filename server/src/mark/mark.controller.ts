import { Controller, Get, Post, Body, Param, UseGuards, Query } from '@nestjs/common';
import { MarkService } from './mark.service';
import { BulkCreateMarkDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser, Roles } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole, ExamType } from '@prisma/client';

@Controller('marks')
@UseGuards(JwtAuthGuard, TenantGuard)
export class MarkController {
    constructor(private readonly markService: MarkService) {}

    @Post('bulk')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    upsertBulk(@Body() bulkCreateMarkDto: BulkCreateMarkDto, @CurrentUser() user: CurrentUserPayload) {
        return this.markService.upsertMarks(bulkCreateMarkDto, user);
    }

    @Get('student/:studentId')
    getScorecard(@Param('studentId') studentId: string, @CurrentUser() user: CurrentUserPayload) {
        return this.markService.getScorecard(studentId, user);
    }

    @Get('class/:classSectionId')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    getClassMarks(
        @Param('classSectionId') classSectionId: string,
        @Query('examType') examType: ExamType,
        @CurrentUser() user: CurrentUserPayload
    ) {
        return this.markService.getClassMarks(classSectionId, examType, user);
    }
}
