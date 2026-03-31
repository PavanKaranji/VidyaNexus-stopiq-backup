import { PrismaService } from '../prisma';
import { CreateAssetDto, UpdateAssetDto, BorrowAssetDto, ReturnAssetDto } from './dto';
export declare class AssetService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateAssetDto): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
        category: {
            id: string;
            name: string;
            type: string | null;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.AssetStatus;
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
            type: string | null;
        };
        _count: {
            borrows: number;
            maintenance: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.AssetStatus;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    })[]>;
    findOne(id: string): Promise<{
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
        category: {
            id: string;
            name: string;
            type: string | null;
        };
        borrows: {
            id: string;
            createdAt: Date;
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
            description: string;
            vendorId: string | null;
            assetId: string;
            date: Date;
            cost: number;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.AssetStatus;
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
            type: string | null;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.AssetStatus;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
    borrowAsset(dto: BorrowAssetDto): Promise<{
        asset: {
            id: string;
            name: string;
            createdAt: Date;
            branchId: string;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.AssetStatus;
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
        dueDate: Date | null;
        assetId: string;
        notes: string | null;
        borrowerId: string;
        borrowerName: string;
        issueDate: Date;
        returnDate: Date | null;
    }>;
    returnAsset(dto: ReturnAssetDto): Promise<{
        asset: {
            id: string;
            name: string;
            createdAt: Date;
            branchId: string;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.AssetStatus;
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
        dueDate: Date | null;
        assetId: string;
        notes: string | null;
        borrowerId: string;
        borrowerName: string;
        issueDate: Date;
        returnDate: Date | null;
    }>;
    getCategories(): Promise<({
        _count: {
            assets: number;
        };
    } & {
        id: string;
        name: string;
        type: string | null;
    })[]>;
    createCategory(name: string, type?: string): Promise<{
        id: string;
        name: string;
        type: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.AssetStatus;
        description: string | null;
        assetCode: string;
        categoryId: string;
        purchaseDate: Date | null;
        purchaseCost: number;
        currentValue: number;
        location: string | null;
    }>;
}
