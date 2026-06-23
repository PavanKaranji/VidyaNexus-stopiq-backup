import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto, CreatePaymentDto, UpdateInvoiceDto } from './dto';
import { Roles, CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('invoices')
export class InvoiceController {
    constructor(private readonly invoiceService: InvoiceService) { }

    @Post()
    @Roles(UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
    create(@Body() dto: CreateInvoiceDto) {
        return this.invoiceService.create(dto);
    }

    @Get()
    @Roles(UserRole.ACCOUNTANT, UserRole.ORG_ADMIN, UserRole.MANAGEMENT_HEAD)
    findAll(
        @Query('academicYearId') academicYearId: string,
        @Query('type') type?: string,
        @Query('status') status?: string,
        @CurrentUser() user?: CurrentUserPayload,
    ) {
        return this.invoiceService.findAll(academicYearId, type, status, user?.organizationId);
    }

    @Get('student/:studentId')
    findByStudent(
        @Param('studentId') studentId: string,
        @Query('academicYearId') academicYearId?: string,
        @CurrentUser() user?: CurrentUserPayload,
    ) {
        return this.invoiceService.findByStudent(studentId, academicYearId, user?.organizationId);
    }

    @Get('summary')
    @Roles(UserRole.ACCOUNTANT, UserRole.ORG_ADMIN, UserRole.MANAGEMENT_HEAD)
    getSummary(@Query('academicYearId') academicYearId: string, @CurrentUser() user?: CurrentUserPayload) {
        return this.invoiceService.getFinancialSummary(academicYearId, user?.organizationId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.invoiceService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
    update(@Param('id') id: string, @Body() dto: UpdateInvoiceDto) {
        return this.invoiceService.update(id, dto);
    }

    @Post('payment')
    @Roles(UserRole.ACCOUNTANT, UserRole.ORG_ADMIN)
    recordPayment(@Body() dto: CreatePaymentDto) {
        return this.invoiceService.recordPayment(dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ACCOUNTANT)
    remove(@Param('id') id: string) {
        return this.invoiceService.remove(id);
    }
}
