import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { RegisterFcmTokenDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';

@Controller('notifications')
@UseGuards(JwtAuthGuard, TenantGuard)
export class NotificationController {
    constructor(private readonly notificationService: NotificationService) {}

    @Get()
    getUserNotifications(@CurrentUser() user: CurrentUserPayload) {
        return this.notificationService.getUserNotifications(user);
    }

    @Patch(':id/read')
    markAsRead(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
        return this.notificationService.markAsRead(id, user);
    }

    @Post('register-token')
    registerDeviceToken(@Body() dto: RegisterFcmTokenDto, @CurrentUser() user: CurrentUserPayload) {
        return this.notificationService.registerDeviceToken(user, dto.token);
    }
}
