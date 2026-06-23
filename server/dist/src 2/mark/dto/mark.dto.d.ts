import { ExamType } from '@prisma/client';
export declare class CreateMarkDto {
    studentId: string;
    classSectionId: string;
    subjectId: string;
    examType: ExamType;
    marks: number;
}
export declare class BulkCreateMarkDto {
    marks: CreateMarkDto[];
}
