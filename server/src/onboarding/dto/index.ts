import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

class CoreStaffMemberDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  phone?: string;
}

export class AssignCoreStaffDto {
  @IsString()
  @IsNotEmpty()
  organizationId: string;

  @IsString()
  @IsNotEmpty()
  branchId: string;

  @ValidateNested()
  @Type(() => CoreStaffMemberDto)
  principal: CoreStaffMemberDto;

  @ValidateNested()
  @Type(() => CoreStaffMemberDto)
  accountant: CoreStaffMemberDto;
}

export class SeedOnboardingStepsDto {
  @IsString()
  @IsNotEmpty()
  organizationId: string;
}
