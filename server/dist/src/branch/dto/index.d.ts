import { SyllabusType } from '@prisma/client';
export declare class CreateBranchDto {
    organizationId: string;
    name: string;
    address?: string;
    syllabusType: SyllabusType;
}
export declare class UpdateBranchDto {
    name?: string;
    address?: string;
    syllabusType?: SyllabusType;
}
