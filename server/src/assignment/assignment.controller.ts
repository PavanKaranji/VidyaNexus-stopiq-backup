import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { CreateAssignmentDto, UpdateAssignmentDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser, Roles } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('assignments')
@UseGuards(JwtAuthGuard, TenantGuard)
export class AssignmentController {
    constructor(private readonly assignmentService: AssignmentService) {}

    @Post()
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    create(@Body() createAssignmentDto: CreateAssignmentDto, @CurrentUser() user: CurrentUserPayload) {
        return this.assignmentService.create(createAssignmentDto, user);
    }

    @Get()
    findAll(@CurrentUser() user: CurrentUserPayload, @Query('classSectionId') classSectionId?: string) {
        return this.assignmentService.findAll(user, classSectionId);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
        return this.assignmentService.findOne(id, user);
    }

    @Patch(':id')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    update(@Param('id') id: string, @Body() updateAssignmentDto: UpdateAssignmentDto, @CurrentUser() user: CurrentUserPayload) {
        return this.assignmentService.update(id, updateAssignmentDto, user);
    }

    @Delete(':id')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    remove(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
        return this.assignmentService.remove(id, user);
    }
}
