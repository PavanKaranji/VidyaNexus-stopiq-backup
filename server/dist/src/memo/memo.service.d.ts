import { PrismaService } from '../prisma';
import { CreateMemoDto } from './dto';
export declare class MemoService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateMemoDto, senderId: string): Promise<{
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
    findAll(userId: string, role: string): Promise<({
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
    acknowledge(memoId: string, userId: string): Promise<{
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
    getAcknowledgementStatus(memoId: string): Promise<{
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
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        content: string;
        senderId: string;
        priority: string;
    }>;
}
