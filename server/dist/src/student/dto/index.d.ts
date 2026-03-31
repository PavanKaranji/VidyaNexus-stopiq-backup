export declare class CreateGuardianDto {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
}
export declare class CreateStudentDto {
    admissionNo: string;
    fullName: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    address?: string;
    guardians?: CreateGuardianDto[];
}
export declare class UpdateStudentDto {
    fullName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    address?: string;
}
export declare class EnrollStudentDto {
    studentId: string;
    academicYearId: string;
    classSectionId: string;
    rollNumber?: string;
}
export declare class PromoteStudentsDto {
    studentIds: string[];
    fromAcademicYearId: string;
    toAcademicYearId: string;
    toClassSectionId: string;
}
