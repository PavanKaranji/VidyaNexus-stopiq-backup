export declare class CreateAssetDto {
    categoryId: string;
    branchId: string;
    name: string;
    description?: string;
    purchaseDate?: string;
    purchaseCost?: number;
    currentValue?: number;
    location?: string;
}
export declare class UpdateAssetDto {
    name?: string;
    description?: string;
    location?: string;
    currentValue?: number;
    status?: string;
}
export declare class BorrowAssetDto {
    assetId: string;
    borrowerId: string;
    borrowerName: string;
    dueDate?: string;
    notes?: string;
}
export declare class ReturnAssetDto {
    borrowLogId: string;
    notes?: string;
}
