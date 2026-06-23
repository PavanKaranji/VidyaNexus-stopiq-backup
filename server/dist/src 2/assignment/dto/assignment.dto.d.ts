import { AssignmentStatus } from '@prisma/client';
export declare class CreateAssignmentDto {
    classSectionId: string;
    subjectId: string;
    title: string;
    description?: string;
    fileUrl?: string;
    dueDate: string;
    status?: AssignmentStatus;
}
export declare class UpdateAssignmentDto {
    title?: string;
    description?: string;
    fileUrl?: string;
    dueDate?: string;
    status?: AssignmentStatus;
}
