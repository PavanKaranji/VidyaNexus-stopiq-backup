import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateGuardianDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    relationship: string;

    @IsString()
    @IsNotEmpty()
    phone: string;

    @IsString()
    @IsOptional()
    email?: string;
}

export class CreateStudentDto {
    @IsString()
    @IsNotEmpty()
    admissionNo: string;

    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsString()
    @IsOptional()
    dateOfBirth?: string;

    @IsString()
    @IsOptional()
    gender?: string;

    @IsString()
    @IsOptional()
    bloodGroup?: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsArray()
    @IsOptional()
    guardians?: CreateGuardianDto[];
}

export class UpdateStudentDto {
    @IsString()
    @IsOptional()
    fullName?: string;

    @IsString()
    @IsOptional()
    dateOfBirth?: string;

    @IsString()
    @IsOptional()
    gender?: string;

    @IsString()
    @IsOptional()
    bloodGroup?: string;

    @IsString()
    @IsOptional()
    address?: string;
}

export class EnrollStudentDto {
    @IsString()
    @IsNotEmpty()
    studentId: string;

    @IsString()
    @IsNotEmpty()
    academicYearId: string;

    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsString()
    @IsOptional()
    rollNumber?: string;
}

export class PromoteStudentsDto {
    @IsArray()
    @IsNotEmpty()
    studentIds: string[];

    @IsString()
    @IsNotEmpty()
    fromAcademicYearId: string;

    @IsString()
    @IsNotEmpty()
    toAcademicYearId: string;

    @IsString()
    @IsNotEmpty()
    toClassSectionId: string;
}
