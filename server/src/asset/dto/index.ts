import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAssetDto {
    @IsString()
    @IsNotEmpty()
    categoryId: string;

    @IsString()
    @IsNotEmpty()
    branchId: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsDateString()
    @IsOptional()
    purchaseDate?: string;

    @IsNumber()
    @IsOptional()
    purchaseCost?: number;

    @IsNumber()
    @IsOptional()
    currentValue?: number;

    @IsString()
    @IsOptional()
    location?: string;
}

export class UpdateAssetDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    location?: string;

    @IsNumber()
    @IsOptional()
    currentValue?: number;

    @IsString()
    @IsOptional()
    status?: string;
}

export class BorrowAssetDto {
    @IsString()
    @IsNotEmpty()
    assetId: string;

    @IsString()
    @IsNotEmpty()
    borrowerId: string;

    @IsString()
    @IsNotEmpty()
    borrowerName: string;

    @IsDateString()
    @IsOptional()
    dueDate?: string;

    @IsString()
    @IsOptional()
    notes?: string;
}

export class ReturnAssetDto {
    @IsString()
    @IsNotEmpty()
    borrowLogId: string;

    @IsString()
    @IsOptional()
    notes?: string;
}
