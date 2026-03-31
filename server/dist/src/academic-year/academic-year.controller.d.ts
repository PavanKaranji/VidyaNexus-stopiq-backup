import { AcademicYearService } from './academic-year.service';
import { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto';
export declare class AcademicYearController {
    private readonly academicYearService;
    constructor(academicYearService: AcademicYearService);
    create(dto: CreateAcademicYearDto): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    findAll(branchId: string): Promise<({
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
        _count: {
            classSections: number;
            enrollments: number;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    })[]>;
    findActive(branchId: string): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
        classSections: ({
            grade: {
                id: string;
                syllabusType: import(".prisma/client").$Enums.SyllabusType;
                label: string;
                displayOrder: number;
            };
        } & {
            id: string;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
        })[];
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    findOne(id: string): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
        classSections: ({
            grade: {
                id: string;
                syllabusType: import(".prisma/client").$Enums.SyllabusType;
                label: string;
                displayOrder: number;
            };
        } & {
            id: string;
            academicYearId: string;
            gradeId: string;
            section: string;
            classCode: string;
        })[];
        _count: {
            enrollments: number;
            attendances: number;
            invoices: number;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    update(id: string, dto: UpdateAcademicYearDto): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    activate(id: string): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    deactivate(id: string): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
    } & {
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        branchId: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
}
