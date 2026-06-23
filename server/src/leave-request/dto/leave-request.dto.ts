import { IsString, IsNotEmpty, IsDateString, IsEnum } from 'class-validator';
import { LeaveStatus } from '@prisma/client';

export class CreateLeaveRequestDto {
    @IsString()
    @IsNotEmpty()
    reason: string;

    @IsDateString()
    @IsNotEmpty()
    fromDate: string;

    @IsDateString()
    @IsNotEmpty()
    toDate: string;
}

export class UpdateLeaveStatusDto {
    @IsEnum(LeaveStatus)
    @IsNotEmpty()
    status: LeaveStatus;
}
