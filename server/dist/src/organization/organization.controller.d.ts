import { OrganizationService } from './organization.service';
import { CreateOrganizationDto, UpdateOrganizationDto } from './dto';
export declare class OrganizationController {
    private readonly organizationService;
    constructor(organizationService: OrganizationService);
    create(dto: CreateOrganizationDto): Promise<{
        branches: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        }[];
    } & {
        id: string;
        code: string;
        name: string;
        createdAt: Date;
    }>;
    findAll(): Promise<({
        branches: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        }[];
    } & {
        id: string;
        code: string;
        name: string;
        createdAt: Date;
    })[]>;
    findOne(id: string): Promise<{
        branches: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        }[];
    } & {
        id: string;
        code: string;
        name: string;
        createdAt: Date;
    }>;
    update(id: string, dto: UpdateOrganizationDto): Promise<{
        branches: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        }[];
    } & {
        id: string;
        code: string;
        name: string;
        createdAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        code: string;
        name: string;
        createdAt: Date;
    }>;
}
