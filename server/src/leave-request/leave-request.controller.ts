import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { LeaveRequestService } from './leave-request.service';
import { CreateLeaveRequestDto, UpdateLeaveStatusDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser, Roles } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('leave-requests')
@UseGuards(JwtAuthGuard, TenantGuard)
export class LeaveRequestController {
    constructor(private readonly leaveRequestService: LeaveRequestService) {}

    @Post()
    create(@Body() createLeaveRequestDto: CreateLeaveRequestDto, @CurrentUser() user: CurrentUserPayload) {
        return this.leaveRequestService.create(createLeaveRequestDto, user);
    }

    @Get('me')
    findAllForUser(@CurrentUser() user: CurrentUserPayload) {
        return this.leaveRequestService.findAllForUser(user);
    }

    @Get('all')
    @Roles(UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    findAllForTenant(@CurrentUser() user: CurrentUserPayload) {
        return this.leaveRequestService.findAllForTenant(user);
    }

    @Patch(':id/status')
    @Roles(UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    updateStatus(
        @Param('id') id: string,
        @Body() updateLeaveStatusDto: UpdateLeaveStatusDto,
        @CurrentUser() user: CurrentUserPayload
    ) {
        return this.leaveRequestService.updateStatus(id, updateLeaveStatusDto, user);
    }
}
