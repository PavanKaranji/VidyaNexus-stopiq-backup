import { IsString, IsNotEmpty, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { AssignmentStatus } from '@prisma/client';

export class CreateAssignmentDto {
    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsString()
    @IsNotEmpty()
    subjectId: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    fileUrl?: string;

    @IsDateString()
    @IsNotEmpty()
    dueDate: string;

    @IsOptional()
    @IsEnum(AssignmentStatus)
    status?: AssignmentStatus;
}

export class UpdateAssignmentDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    fileUrl?: string;

    @IsOptional()
    @IsDateString()
    dueDate?: string;

    @IsOptional()
    @IsEnum(AssignmentStatus)
    status?: AssignmentStatus;
}
