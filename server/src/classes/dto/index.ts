import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  academicYearId: string;

  @IsInt()
  @Min(1)
  @Max(10)
  grade: number;

  @IsString()
  @IsNotEmpty()
  section: string;

  @IsString()
  @IsOptional()
  classTeacherId?: string;
}

export class UpdateClassDto {
  @IsString()
  @IsOptional()
  classTeacherId?: string;
}
