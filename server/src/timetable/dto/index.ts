import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

export class TimetableSlotDto {
  @IsInt()
  @Min(1)
  @Max(7)
  dayOfWeek: number;

  @IsInt()
  @Min(1)
  periodNumber: number;

  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsString()
  @IsNotEmpty()
  teacherId: string;
}

export class UpsertTimetableDto {
  @IsString()
  @IsNotEmpty()
  classSectionId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TimetableSlotDto)
  entries: TimetableSlotDto[];
}
