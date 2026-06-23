"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var InvoiceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let InvoiceService = InvoiceService_1 = class InvoiceService {
    prisma;
    logger = new common_1.Logger(InvoiceService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const invoiceNo = `INV-${Date.now().toString(36).toUpperCase()}`;
        return this.prisma.invoice.create({
            data: {
                invoiceNo,
                academicYearId: dto.academicYearId,
                type: dto.type,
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
    async findAll(academicYearId, type, status, organizationId) {
        const invoices = await this.prisma.invoice.findMany({
            where: {
                academicYearId,
                academicYear: organizationId ? {
                    branch: {
                        organizationId,
                    },
                } : undefined,
                type: type ? type : undefined,
                status: status ? status : undefined,
            },
            include: { student: true, vendor: true, payments: true },
            orderBy: { createdAt: 'desc' },
        });
        this.logger.debug(`Fetched ${invoices.length} invoices for organization ${organizationId ?? 'all'}`);
        return invoices;
    }
    async findByStudent(studentId, academicYearId, organizationId) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Invoice with ID ${id} not found`);
        }
        return invoice;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.invoice.update({
            where: { id },
            data: {
                amount: dto.amount,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                description: dto.description,
                status: dto.status,
            },
            include: { student: true, payments: true },
        });
    }
    async recordPayment(dto) {
        const invoice = await this.findOne(dto.invoiceId);
        const paymentNo = `PAY-${Date.now().toString(36).toUpperCase()}`;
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
                    status: newStatus,
                },
            });
            return payment;
        });
    }
    async getFinancialSummary(academicYearId, organizationId) {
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
    async remove(id) {
        const invoice = await this.findOne(id);
        if (invoice.paidAmount > 0) {
            throw new common_1.BadRequestException('Cannot delete invoice with payments');
        }
        return this.prisma.invoice.delete({ where: { id } });
    }
};
exports.InvoiceService = InvoiceService;
exports.InvoiceService = InvoiceService = InvoiceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], InvoiceService);
//# sourceMappingURL=invoice.service.js.map