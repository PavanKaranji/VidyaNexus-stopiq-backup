import { MemoService } from './memo.service';
import { CreateMemoDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class MemoController {
    private readonly memoService;
    constructor(memoService: MemoService);
    create(dto: CreateMemoDto, user: CurrentUserPayload): Promise<{
        sender: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
        recipients: ({
            user: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                isActive: boolean;
                deletedAt: Date | null;
                primaryBranchId: string | null;
                firebaseUid: string | null;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole | null;
            };
        } & {
            id: string;
            tenantId: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }>;
    findAll(user: CurrentUserPayload): Promise<({
        recipients: ({
            user: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                isActive: boolean;
                deletedAt: Date | null;
                primaryBranchId: string | null;
                firebaseUid: string | null;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole | null;
            };
        } & {
            id: string;
            tenantId: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    })[] | {
        acknowledged: boolean;
        acknowledgedAt: Date | null;
        sender: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }[]>;
    findOne(id: string): Promise<{
        sender: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            isActive: boolean;
            deletedAt: Date | null;
            primaryBranchId: string | null;
            firebaseUid: string | null;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
        recipients: ({
            user: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                isActive: boolean;
                deletedAt: Date | null;
                primaryBranchId: string | null;
                firebaseUid: string | null;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole | null;
            };
        } & {
            id: string;
            tenantId: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }>;
    getAcknowledgements(id: string): Promise<{
        total: number;
        acknowledged: number;
        pending: number;
        percentComplete: number;
        acknowledgedUsers: {
            userId: string;
            name: string;
            acknowledgedAt: Date | null;
        }[];
        pendingUsers: {
            userId: string;
            name: string;
        }[];
    }>;
    acknowledge(id: string, user: CurrentUserPayload): Promise<{
        memo: {
            id: string;
            createdAt: Date;
            tenantId: string;
            title: string;
            content: string;
            senderId: string;
            priority: string;
        };
    } & {
        id: string;
        tenantId: string;
        userId: string;
        acknowledgedAt: Date | null;
        memoId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }>;
}
