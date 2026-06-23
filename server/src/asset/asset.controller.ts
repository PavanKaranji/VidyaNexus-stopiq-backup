import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { AssetService } from './asset.service';
import { CreateAssetDto, UpdateAssetDto, BorrowAssetDto, ReturnAssetDto } from './dto';
import { Roles, CurrentUser, CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('assets')
export class AssetController {
    constructor(private readonly assetService: AssetService) { }

    @Post()
    @Roles(UserRole.ORG_ADMIN, UserRole.LIBRARIAN, UserRole.LAB_INSTRUCTOR)
    create(@Body() dto: CreateAssetDto) {
        return this.assetService.create(dto);
    }

    @Get()
    findAll(
        @Query('branchId') branchId: string,
        @Query('categoryId') categoryId?: string,
        @Query('status') status?: string,
    ) {
        return this.assetService.findAll(branchId, categoryId, status);
    }

    @Get('categories')
    getCategories() {
        return this.assetService.getCategories();
    }

    @Post('categories')
    @Roles(UserRole.ORG_ADMIN, UserRole.LIBRARIAN, UserRole.LAB_INSTRUCTOR)
    createCategory(@Body() body: { name: string; type?: string }) {
        return this.assetService.createCategory(body.name, body.type);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.assetService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRole.ORG_ADMIN, UserRole.LIBRARIAN, UserRole.LAB_INSTRUCTOR)
    update(@Param('id') id: string, @Body() dto: UpdateAssetDto) {
        return this.assetService.update(id, dto);
    }

    @Post('borrow')
    @Roles(UserRole.LIBRARIAN, UserRole.LAB_INSTRUCTOR, UserRole.TEACHER)
    borrow(@Body() dto: BorrowAssetDto) {
        return this.assetService.borrowAsset(dto);
    }

    @Post('return')
    @Roles(UserRole.LIBRARIAN, UserRole.LAB_INSTRUCTOR, UserRole.TEACHER)
    return(@Body() dto: ReturnAssetDto) {
        return this.assetService.returnAsset(dto);
    }

    @Delete(':id')
    @Roles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN)
    remove(@Param('id') id: string) {
        return this.assetService.remove(id);
    }
}
