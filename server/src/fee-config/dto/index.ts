import { FeeFrequency } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateFeeConfigDto {
  @IsString()
  @IsNotEmpty()
  branchId: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsEnum(FeeFrequency)
  frequency: FeeFrequency;
}

export class UpdateFeeConfigDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  amount?: number;

  @IsEnum(FeeFrequency)
  @IsOptional()
  frequency?: FeeFrequency;

  @IsOptional()
  isActive?: boolean;
}
