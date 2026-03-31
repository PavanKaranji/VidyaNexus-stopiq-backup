import { IsArray, IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class MarkAttendanceDto {
    @IsString()
    @IsNotEmpty()
    studentId: string;

    @IsString()
    @IsNotEmpty()
    academicYearId: string;

    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsDateString()
    date: string;

    @IsString()
    @IsNotEmpty()
    status: string; // 'PRESENT' | 'ABSENT'

    @IsString()
    @IsOptional()
    notes?: string;
}

class AttendanceRecordDto {
    @IsString()
    @IsNotEmpty()
    studentId: string;

    @IsString()
    @IsNotEmpty()
    status: string;
}

export class BulkAttendanceDto {
    @IsString()
    @IsNotEmpty()
    academicYearId: string;

    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsDateString()
    date: string;

    @IsArray()
    records: AttendanceRecordDto[];
}
