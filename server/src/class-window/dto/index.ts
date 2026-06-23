import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateClassWindowEntryDto {
  @IsString()
  @IsNotEmpty()
  classSectionId: string;

  @IsDateString()
  date: string;

  @IsInt()
  @Min(1)
  periodNumber: number;

  @IsString()
  @IsNotEmpty()
  description: string;
}

export class ParentClassWindowQueryDto {
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsDateString()
  @IsOptional()
  date?: string;
}
