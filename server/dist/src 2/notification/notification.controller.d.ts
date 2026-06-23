import { NotificationService } from './notification.service';
import { RegisterFcmTokenDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    getUserNotifications(user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        message: string;
        userId: string;
        isRead: boolean;
    }[]>;
    markAsRead(id: string, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        message: string;
        userId: string;
        isRead: boolean;
    } | {
        success: boolean;
        message: string;
    }>;
    registerDeviceToken(dto: RegisterFcmTokenDto, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        refreshToken: string;
        userId: string;
        deviceName: string | null;
        userAgent: string | null;
        ipAddress: string | null;
        expiresAt: Date;
        revokedAt: Date | null;
        fcmToken: string | null;
    } | {
        success: boolean;
        reason: string;
    }>;
}
