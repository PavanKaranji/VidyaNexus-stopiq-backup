import { PrismaService } from '../prisma';
import { CreateLeaveRequestDto, UpdateLeaveStatusDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class LeaveRequestService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateLeaveRequestDto, user: CurrentUserPayload): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.LeaveStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        userId: string;
        reason: string;
        fromDate: Date;
        toDate: Date;
        approvedById: string | null;
    }>;
    findAllForUser(user: CurrentUserPayload): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.LeaveStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        userId: string;
        reason: string;
        fromDate: Date;
        toDate: Date;
        approvedById: string | null;
    }[]>;
    findAllForTenant(user: CurrentUserPayload): Promise<({
        user: {
            name: string;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.LeaveStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        userId: string;
        reason: string;
        fromDate: Date;
        toDate: Date;
        approvedById: string | null;
    })[]>;
    updateStatus(id: string, dto: UpdateLeaveStatusDto, user: CurrentUserPayload): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.LeaveStatus;
        createdAt: Date;
        updatedAt: Date | null;
        tenantId: string;
        userId: string;
        reason: string;
        fromDate: Date;
        toDate: Date;
        approvedById: string | null;
    }>;
}
