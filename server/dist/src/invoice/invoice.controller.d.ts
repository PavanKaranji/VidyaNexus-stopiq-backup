import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto, CreatePaymentDto, UpdateInvoiceDto } from './dto';
export declare class InvoiceController {
    private readonly invoiceService;
    constructor(invoiceService: InvoiceService);
    create(dto: CreateInvoiceDto): Promise<{
        academicYear: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        };
        student: {
            id: string;
            createdAt: Date;
            address: string | null;
            updatedAt: Date;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        } | null;
        vendor: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
            address: string | null;
            isActive: boolean;
            phone: string;
            email: string | null;
            updatedAt: Date;
            contactName: string | null;
            gstin: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    }>;
    findAll(academicYearId: string, type?: string, status?: string): Promise<({
        student: {
            id: string;
            createdAt: Date;
            address: string | null;
            updatedAt: Date;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        } | null;
        vendor: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
            address: string | null;
            isActive: boolean;
            phone: string;
            email: string | null;
            updatedAt: Date;
            contactName: string | null;
            gstin: string | null;
        } | null;
        payments: {
            id: string;
            createdAt: Date;
            amount: number;
            notes: string | null;
            invoiceId: string;
            method: string;
            reference: string | null;
            paymentDate: Date;
            paymentNo: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    })[]>;
    findByStudent(studentId: string, academicYearId?: string): Promise<({
        academicYear: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        };
        payments: {
            id: string;
            createdAt: Date;
            amount: number;
            notes: string | null;
            invoiceId: string;
            method: string;
            reference: string | null;
            paymentDate: Date;
            paymentNo: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    })[]>;
    getSummary(academicYearId: string): Promise<{
        totalReceivables: number;
        collectedReceivables: number;
        pendingReceivables: number;
        totalPayables: number;
        paidPayables: number;
        pendingPayables: number;
        invoiceCount: number;
    }>;
    findOne(id: string): Promise<{
        academicYear: {
            id: string;
            name: string;
            branchId: string;
            startDate: Date;
            endDate: Date;
            isActive: boolean;
        };
        student: {
            id: string;
            createdAt: Date;
            address: string | null;
            updatedAt: Date;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        } | null;
        vendor: {
            id: string;
            code: string;
            name: string;
            createdAt: Date;
            address: string | null;
            isActive: boolean;
            phone: string;
            email: string | null;
            updatedAt: Date;
            contactName: string | null;
            gstin: string | null;
        } | null;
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
        } | null;
        payments: {
            id: string;
            createdAt: Date;
            amount: number;
            notes: string | null;
            invoiceId: string;
            method: string;
            reference: string | null;
            paymentDate: Date;
            paymentNo: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    }>;
    update(id: string, dto: UpdateInvoiceDto): Promise<{
        student: {
            id: string;
            createdAt: Date;
            address: string | null;
            updatedAt: Date;
            admissionNo: string;
            fullName: string;
            dateOfBirth: Date | null;
            gender: string | null;
            bloodGroup: string | null;
            photoUrl: string | null;
        } | null;
        payments: {
            id: string;
            createdAt: Date;
            amount: number;
            notes: string | null;
            invoiceId: string;
            method: string;
            reference: string | null;
            paymentDate: Date;
            paymentNo: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    }>;
    recordPayment(dto: CreatePaymentDto): Promise<{
        id: string;
        createdAt: Date;
        amount: number;
        notes: string | null;
        invoiceId: string;
        method: string;
        reference: string | null;
        paymentDate: Date;
        paymentNo: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        academicYearId: string;
        updatedAt: Date;
        studentId: string | null;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        invoiceNo: string;
        type: import(".prisma/client").$Enums.InvoiceType;
        amount: number;
        paidAmount: number;
        dueDate: Date;
        description: string | null;
        staffId: string | null;
        vendorId: string | null;
        assetId: string | null;
    }>;
}
