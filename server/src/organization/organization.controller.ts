import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto, UpdateOrganizationDto } from './dto';
import { Roles } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('organizations')
export class OrganizationController {
    constructor(private readonly organizationService: OrganizationService) { }

    @Post()
    @Roles(UserRole.SUPER_ADMIN)
    create(@Body() dto: CreateOrganizationDto) {
        return this.organizationService.create(dto);
    }

    @Get()
    @Roles(UserRole.SUPER_ADMIN, UserRole.MANAGEMENT_HEAD)
    findAll() {
        return this.organizationService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.MANAGEMENT_HEAD, UserRole.ORG_ADMIN)
    findOne(@Param('id') id: string) {
        return this.organizationService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.SUPER_ADMIN)
    update(@Param('id') id: string, @Body() dto: UpdateOrganizationDto) {
        return this.organizationService.update(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN)
    remove(@Param('id') id: string) {
        return this.organizationService.remove(id);
    }
}
