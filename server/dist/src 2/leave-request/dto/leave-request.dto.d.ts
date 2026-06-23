import { LeaveStatus } from '@prisma/client';
export declare class CreateLeaveRequestDto {
    reason: string;
    fromDate: string;
    toDate: string;
}
export declare class UpdateLeaveStatusDto {
    status: LeaveStatus;
}
