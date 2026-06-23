import { AssetService } from './asset.service';
import { CreateAssetDto, UpdateAssetDto, BorrowAssetDto, ReturnAssetDto } from './dto';
export declare class AssetController {
    private readonly assetService;
    constructor(assetService: AssetService);
    create(dto: CreateAssetDto): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
        category: {
            id: string;
            name: string;
            tenantId: string;
            type: string | null;
        };
    } & {
        id: string;
        name: string;
        status: import(".prisma/client").$Enums.AssetStatus;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        deletedAt: Date | null;
        branchId: string;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
    findAll(branchId: string, categoryId?: string, status?: string): Promise<({
        category: {
            id: string;
            name: string;
            tenantId: string;
            type: string | null;
        };
        _count: {
            borrows: number;
            maintenance: number;
        };
    } & {
        id: string;
        name: string;
        status: import(".prisma/client").$Enums.AssetStatus;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        deletedAt: Date | null;
        branchId: string;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    })[]>;
    getCategories(): Promise<({
        _count: {
            assets: number;
        };
    } & {
        id: string;
        name: string;
        tenantId: string;
        type: string | null;
    })[]>;
    createCategory(body: {
        name: string;
        type?: string;
    }): Promise<{
        id: string;
        name: string;
        tenantId: string;
        type: string | null;
    }>;
    findOne(id: string): Promise<{
        branch: {
            id: string;
            code: string | null;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            organizationId: string;
            address: string | null;
            city: string | null;
            state: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
            isActive: boolean;
            deletedAt: Date | null;
        };
        category: {
            id: string;
            name: string;
            tenantId: string;
            type: string | null;
        };
        borrows: {
            id: string;
            createdAt: Date;
            tenantId: string;
            dueDate: Date | null;
            assetId: string;
            notes: string | null;
            borrowerId: string;
            borrowerName: string;
            issueDate: Date;
            returnDate: Date | null;
        }[];
        maintenance: {
            id: string;
            createdAt: Date;
            tenantId: string;
            description: string;
            vendorId: string | null;
            assetId: string;
            date: Date;
            cost: number;
        }[];
    } & {
        id: string;
        name: string;
        status: import(".prisma/client").$Enums.AssetStatus;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        deletedAt: Date | null;
        branchId: string;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
    update(id: string, dto: UpdateAssetDto): Promise<{
        category: {
            id: string;
            name: string;
            tenantId: string;
            type: string | null;
        };
    } & {
        id: string;
        name: string;
        status: import(".prisma/client").$Enums.AssetStatus;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        deletedAt: Date | null;
        branchId: string;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
    borrow(dto: BorrowAssetDto): Promise<{
        asset: {
            id: string;
            name: string;
            status: import(".prisma/client").$Enums.AssetStatus;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            deletedAt: Date | null;
            branchId: string;
            description: string | null;
            assetCode: string;
            categoryId: string;
            purchaseDate: Date | null;
            purchaseCost: number;
            currentValue: number;
            location: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        dueDate: Date | null;
        assetId: string;
        notes: string | null;
        borrowerId: string;
        borrowerName: string;
        issueDate: Date;
        returnDate: Date | null;
    }>;
    return(dto: ReturnAssetDto): Promise<{
        asset: {
            id: string;
            name: string;
            status: import(".prisma/client").$Enums.AssetStatus;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            deletedAt: Date | null;
            branchId: string;
            description: string | null;
            assetCode: string;
            categoryId: string;
            purchaseDate: Date | null;
            purchaseCost: number;
            currentValue: number;
            location: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        dueDate: Date | null;
        assetId: string;
        notes: string | null;
        borrowerId: string;
        borrowerName: string;
        issueDate: Date;
        returnDate: Date | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        status: import(".prisma/client").$Enums.AssetStatus;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        deletedAt: Date | null;
        branchId: string;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
}
