export declare class CreateInvoiceDto {
    academicYearId: string;
    type: string;
    amount: number;
    dueDate: string;
    description?: string;
    studentId?: string;
    vendorId?: string;
    assetId?: string;
}
export declare class UpdateInvoiceDto {
    amount?: number;
    dueDate?: string;
    description?: string;
    status?: string;
}
export declare class CreatePaymentDto {
    invoiceId: string;
    amount: number;
    method: string;
    reference?: string;
    paymentDate?: string;
    notes?: string;
}
