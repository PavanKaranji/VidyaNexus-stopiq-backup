import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { BranchService } from './branch.service';
import { CreateBranchDto, UpdateBranchDto } from './dto';
import { Roles, CurrentUser, CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('branches')
export class BranchController {
    constructor(private readonly branchService: BranchService) { }

    @Post()
    @Roles(UserRole.SUPER_ADMIN, UserRole.MANAGEMENT_HEAD)
    create(@Body() dto: CreateBranchDto) {
        return this.branchService.create(dto);
    }

    @Get()
    @Roles(UserRole.SUPER_ADMIN, UserRole.MANAGEMENT_HEAD, UserRole.ADMIN)
    findAll(@Query('organizationId') organizationId?: string) {
        return this.branchService.findAll(organizationId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.branchService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.MANAGEMENT_HEAD, UserRole.ADMIN)
    update(@Param('id') id: string, @Body() dto: UpdateBranchDto) {
        return this.branchService.update(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN)
    remove(@Param('id') id: string) {
        return this.branchService.remove(id);
    }
}
