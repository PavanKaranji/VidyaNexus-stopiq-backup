import { LeaveRequestService } from './leave-request.service';
import { CreateLeaveRequestDto, UpdateLeaveStatusDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class LeaveRequestController {
    private readonly leaveRequestService;
    constructor(leaveRequestService: LeaveRequestService);
    create(createLeaveRequestDto: CreateLeaveRequestDto, user: CurrentUserPayload): Promise<{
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
    updateStatus(id: string, updateLeaveStatusDto: UpdateLeaveStatusDto, user: CurrentUserPayload): Promise<{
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
