import { IsString, IsNotEmpty, IsNumber, IsEnum, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ExamType } from '@prisma/client';

export class CreateMarkDto {
    @IsString()
    @IsNotEmpty()
    studentId: string;

    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsString()
    @IsNotEmpty()
    subjectId: string;

    @IsEnum(ExamType)
    @IsNotEmpty()
    examType: ExamType;

    @IsNumber()
    @IsNotEmpty()
    marks: number;
}

export class BulkCreateMarkDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateMarkDto)
    marks: CreateMarkDto[];
}
