import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateInvoiceDto, CreatePaymentDto, UpdateInvoiceDto } from './dto';
import { InvoiceStatus, InvoiceType } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class InvoiceService {
    private readonly logger = new Logger(InvoiceService.name);

    constructor(private prisma: PrismaService) { }

    async create(dto: CreateInvoiceDto) {
        const invoiceNo = `INV-${Date.now().toString(36).toUpperCase()}`;

        return this.prisma.invoice.create({
            data: {
                invoiceNo,
                academicYearId: dto.academicYearId,
                type: dto.type as InvoiceType,
                amount: dto.amount,
                dueDate: new Date(dto.dueDate),
                description: dto.description,
                studentId: dto.studentId,
                vendorId: dto.vendorId,
                assetId: dto.assetId,
            },
            include: { student: true, vendor: true, academicYear: true },
        });
    }

    async findAll(academicYearId: string, type?: string, status?: string, organizationId?: string) {
        const invoices = await this.prisma.invoice.findMany({
            where: {
                academicYearId,
                academicYear: organizationId ? {
                    branch: {
                        organizationId,
                    },
                } : undefined,
                type: type ? (type as any) : undefined,
                status: status ? (status as any) : undefined,
            },
            include: { student: true, vendor: true, payments: true },
            orderBy: { createdAt: 'desc' },
        });
        this.logger.debug(`Fetched ${invoices.length} invoices for organization ${organizationId ?? 'all'}`);
        return invoices;
    }

    async findByStudent(studentId: string, academicYearId?: string, organizationId?: string) {
        return this.prisma.invoice.findMany({
            where: {
                studentId,
                academicYearId: academicYearId || undefined,
                academicYear: organizationId ? {
                    branch: {
                        organizationId,
                    },
                } : undefined,
            },
            include: { payments: true, academicYear: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const invoice = await this.prisma.invoice.findUnique({
            where: { id },
            include: {
                student: true,
                vendor: true,
                asset: true,
                academicYear: true,
                payments: true
            },
        });
        if (!invoice) {
            throw new NotFoundException(`Invoice with ID ${id} not found`);
        }
        return invoice;
    }

    async update(id: string, dto: UpdateInvoiceDto) {
        await this.findOne(id);
        return this.prisma.invoice.update({
            where: { id },
            data: {
                amount: dto.amount,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                description: dto.description,
                status: dto.status as InvoiceStatus,
            },
            include: { student: true, payments: true },
        });
    }

    async recordPayment(dto: CreatePaymentDto) {
        const invoice = await this.findOne(dto.invoiceId);
        const paymentNo = `PAY-${Date.now().toString(36).toUpperCase()}`;

        // Use transaction to update invoice and create payment
        return this.prisma.$transaction(async (tx) => {
            const payment = await tx.payment.create({
                data: {
                    paymentNo,
                    invoiceId: dto.invoiceId,
                    amount: dto.amount,
                    method: dto.method,
                    reference: dto.reference,
                    paymentDate: dto.paymentDate ? new Date(dto.paymentDate) : new Date(),
                    notes: dto.notes,
                },
            });

            const newPaidAmount = invoice.paidAmount + dto.amount;
            const newStatus = newPaidAmount >= invoice.amount ? 'PAID' : 'PENDING';

            await tx.invoice.update({
                where: { id: dto.invoiceId },
                data: {
                    paidAmount: newPaidAmount,
                    status: newStatus as InvoiceStatus,
                },
            });

            return payment;
        });
    }

    async getFinancialSummary(academicYearId: string, organizationId?: string) {
        const invoices = await this.prisma.invoice.findMany({
            where: {
                academicYearId,
                academicYear: organizationId ? {
                    branch: {
                        organizationId,
                    },
                } : undefined,
            },
        });

        const receivables = invoices.filter(i => i.type === 'RECEIVABLE');
        const payables = invoices.filter(i => i.type === 'PAYABLE');

        return {
            totalReceivables: receivables.reduce((sum, i) => sum + i.amount, 0),
            collectedReceivables: receivables.reduce((sum, i) => sum + i.paidAmount, 0),
            pendingReceivables: receivables.reduce((sum, i) => sum + (i.amount - i.paidAmount), 0),
            totalPayables: payables.reduce((sum, i) => sum + i.amount, 0),
            paidPayables: payables.reduce((sum, i) => sum + i.paidAmount, 0),
            pendingPayables: payables.reduce((sum, i) => sum + (i.amount - i.paidAmount), 0),
            invoiceCount: invoices.length,
        };
    }

    async remove(id: string) {
        const invoice = await this.findOne(id);
        if (invoice.paidAmount > 0) {
            throw new BadRequestException('Cannot delete invoice with payments');
        }
        return this.prisma.invoice.delete({ where: { id } });
    }
}
