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
            branchId: string;
            isActive: boolean;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            updatedAt: Date;
        };
        recipients: ({
            user: {
                id: string;
                name: string;
                createdAt: Date;
                branchId: string;
                isActive: boolean;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole;
                updatedAt: Date;
            };
        } & {
            id: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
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
                branchId: string;
                isActive: boolean;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole;
                updatedAt: Date;
            };
        } & {
            id: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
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
            branchId: string;
            isActive: boolean;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            updatedAt: Date;
        };
        id: string;
        createdAt: Date;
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
            branchId: string;
            isActive: boolean;
            phone: string | null;
            email: string | null;
            passwordHash: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            updatedAt: Date;
        };
        recipients: ({
            user: {
                id: string;
                name: string;
                createdAt: Date;
                branchId: string;
                isActive: boolean;
                phone: string | null;
                email: string | null;
                passwordHash: string | null;
                role: import(".prisma/client").$Enums.UserRole;
                updatedAt: Date;
            };
        } & {
            id: string;
            userId: string;
            acknowledgedAt: Date | null;
            memoId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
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
            title: string;
            content: string;
            senderId: string;
            priority: string;
        };
    } & {
        id: string;
        userId: string;
        acknowledgedAt: Date | null;
        memoId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }>;
}
