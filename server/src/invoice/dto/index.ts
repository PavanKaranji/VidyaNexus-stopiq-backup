import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateInvoiceDto {
    @IsString()
    @IsNotEmpty()
    academicYearId: string;

    @IsString()
    @IsNotEmpty()
    type: string; // 'RECEIVABLE' | 'PAYABLE'

    @IsNumber()
    amount: number;

    @IsDateString()
    dueDate: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    studentId?: string;

    @IsString()
    @IsOptional()
    vendorId?: string;

    @IsString()
    @IsOptional()
    assetId?: string;
}

export class UpdateInvoiceDto {
    @IsNumber()
    @IsOptional()
    amount?: number;

    @IsDateString()
    @IsOptional()
    dueDate?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    status?: string;
}

export class CreatePaymentDto {
    @IsString()
    @IsNotEmpty()
    invoiceId: string;

    @IsNumber()
    amount: number;

    @IsString()
    @IsNotEmpty()
    method: string; // 'CASH' | 'UPI' | 'CARD' | 'BANK_TRANSFER'

    @IsString()
    @IsOptional()
    reference?: string;

    @IsDateString()
    @IsOptional()
    paymentDate?: string;

    @IsString()
    @IsOptional()
    notes?: string;
}
