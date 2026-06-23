import { OnModuleInit } from '@nestjs/common';
import type { CurrentUserPayload } from '../common/decorators';
import { FirebaseService } from '../firebase';
import { PrismaService } from '../prisma';
export declare class NotificationService implements OnModuleInit {
    private readonly prisma;
    private readonly firebaseService;
    private readonly logger;
    private isFirebaseInitialized;
    constructor(prisma: PrismaService, firebaseService: FirebaseService);
    onModuleInit(): void;
    sendPushAndSave(userId: string, tenantId: string, title: string, message: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        message: string;
        userId: string;
        isRead: boolean;
    }>;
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
    registerDeviceToken(user: CurrentUserPayload, fcmToken: string): Promise<{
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
