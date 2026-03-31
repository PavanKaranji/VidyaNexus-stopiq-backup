import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { SyllabusType } from '@prisma/client';

export class CreateBranchDto {
    @IsString()
    @IsNotEmpty()
    organizationId: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsEnum(SyllabusType)
    syllabusType: SyllabusType;
}

export class UpdateBranchDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsEnum(SyllabusType)
    @IsOptional()
    syllabusType?: SyllabusType;
}
