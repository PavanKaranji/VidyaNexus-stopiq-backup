import { IsBoolean, IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAcademicYearDto {
    @IsString()
    @IsNotEmpty()
    branchId: string;

    @IsString()
    @IsNotEmpty()
    name: string; // e.g., "2024-25"

    @IsDateString()
    startDate: string;

    @IsDateString()
    endDate: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}

export class UpdateAcademicYearDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsDateString()
    @IsOptional()
    startDate?: string;

    @IsDateString()
    @IsOptional()
    endDate?: string;
}
