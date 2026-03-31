import { BranchService } from './branch.service';
import { CreateBranchDto, UpdateBranchDto } from './dto';
export declare class BranchController {
    private readonly branchService;
    constructor(branchService: BranchService);
    create(dto: CreateBranchDto): Promise<{
        organization: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
        };
        academicYears: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        organizationId: string;
        address: string | null;
        syllabusType: import(".prisma/client").$Enums.SyllabusType;
    }>;
    findAll(organizationId?: string): Promise<({
        organization: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
        };
        academicYears: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        }[];
        _count: {
            users: number;
            assets: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        organizationId: string;
        address: string | null;
        syllabusType: import(".prisma/client").$Enums.SyllabusType;
    })[]>;
    findOne(id: string): Promise<{
        organization: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
        };
        academicYears: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        }[];
        _count: {
            users: number;
            assets: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        organizationId: string;
        address: string | null;
        syllabusType: import(".prisma/client").$Enums.SyllabusType;
    }>;
    update(id: string, dto: UpdateBranchDto): Promise<{
        organization: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
        };
        academicYears: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        organizationId: string;
        address: string | null;
        syllabusType: import(".prisma/client").$Enums.SyllabusType;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        organizationId: string;
        address: string | null;
        syllabusType: import(".prisma/client").$Enums.SyllabusType;
    }>;
}
