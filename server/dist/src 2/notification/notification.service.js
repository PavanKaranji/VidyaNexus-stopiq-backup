"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const firebase_1 = require("../firebase");
const prisma_1 = require("../prisma");
let NotificationService = NotificationService_1 = class NotificationService {
    prisma;
    firebaseService;
    logger = new common_1.Logger(NotificationService_1.name);
    isFirebaseInitialized = false;
    constructor(prisma, firebaseService) {
        this.prisma = prisma;
        this.firebaseService = firebaseService;
    }
    onModuleInit() {
        this.isFirebaseInitialized = this.firebaseService.isReady();
        if (this.isFirebaseInitialized) {
            this.logger.log('Firebase Admin ready for push notifications');
            return;
        }
        this.logger.warn('Firebase Admin is not configured. Push notifications are disabled.');
    }
    async sendPushAndSave(userId, tenantId, title, message) {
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
            .filter((value) => Boolean(value));
        if (!tokens.length) {
            return notification;
        }
        try {
            await this.firebaseService.messaging().sendEachForMulticast({
                tokens,
                notification: { title, body: message },
            });
            this.logger.log(`Dispatched push notification to ${tokens.length} device(s) for user ${userId}`);
        }
        catch (error) {
            this.logger.error('FCM dispatch failed', error);
        }
        return notification;
    }
    async getUserNotifications(user) {
        return this.prisma.notification.findMany({
            where: { tenantId: user.tenantId, userId: user.userId },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }
    async markAsRead(id, user) {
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
    async registerDeviceToken(user, fcmToken) {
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
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        firebase_1.FirebaseService])
], NotificationService);
//# sourceMappingURL=notification.service.js.map