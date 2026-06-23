import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { CurrentUserPayload } from '../common/decorators';
import { FirebaseService } from '../firebase';
import { PrismaService } from '../prisma';

@Injectable()
export class NotificationService implements OnModuleInit {
  private readonly logger = new Logger(NotificationService.name);
  private isFirebaseInitialized = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly firebaseService: FirebaseService,
  ) {}

  onModuleInit() {
    this.isFirebaseInitialized = this.firebaseService.isReady();

    if (this.isFirebaseInitialized) {
      this.logger.log('Firebase Admin ready for push notifications');
      return;
    }

    this.logger.warn('Firebase Admin is not configured. Push notifications are disabled.');
  }

  async sendPushAndSave(userId: string, tenantId: string, title: string, message: string) {
    const notification = await this.prisma.notification.create({
      data: {
        tenantId,
        userId,
        title,
        message,
        isRead: false,
      },
    });

    if (!this.isFirebaseInitialized) {
      return notification;
    }

    const sessions = await this.prisma.userSession.findMany({
      where: { userId, tenantId, fcmToken: { not: null } },
    });

    const tokens = sessions
      .map((session) => session.fcmToken)
      .filter((value): value is string => Boolean(value));

    if (!tokens.length) {
      return notification;
    }

    try {
      await this.firebaseService.messaging().sendEachForMulticast({
        tokens,
        notification: { title, body: message },
      });
      this.logger.log(`Dispatched push notification to ${tokens.length} device(s) for user ${userId}`);
    } catch (error) {
      this.logger.error('FCM dispatch failed', error);
    }

    return notification;
  }

  async getUserNotifications(user: CurrentUserPayload) {
    return this.prisma.notification.findMany({
      where: { tenantId: user.tenantId, userId: user.userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async markAsRead(id: string, user: CurrentUserPayload) {
    const notification = await this.prisma.notification.findFirst({
      where: { id, tenantId: user.tenantId, userId: user.userId },
    });

    if (!notification) {
      return { success: false, message: 'Notification not found' };
    }

    return this.prisma.notification.update({
      where: { id: notification.id },
      data: { isRead: true },
    });
  }

  async registerDeviceToken(user: CurrentUserPayload, fcmToken: string) {
    const session = await this.prisma.userSession.findFirst({
      where: { userId: user.userId, tenantId: user.tenantId },
      orderBy: { createdAt: 'desc' },
    });

    if (!session) {
      return { success: false, reason: 'No active session found' };
    }

    return this.prisma.userSession.update({
      where: { id: session.id },
      data: { fcmToken },
    });
  }
}
