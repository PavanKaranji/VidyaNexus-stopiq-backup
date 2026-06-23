import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { ClassPostService } from './class-post.service';
import { CreateClassPostDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser, Roles } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('class-posts')
@UseGuards(JwtAuthGuard, TenantGuard)
export class ClassPostController {
    constructor(private readonly classPostService: ClassPostService) {}

    @Post()
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    create(@Body() createClassPostDto: CreateClassPostDto, @CurrentUser() user: CurrentUserPayload) {
        return this.classPostService.create(createClassPostDto, user);
    }

    @Get('class/:classSectionId')
    findAll(@Param('classSectionId') classSectionId: string, @CurrentUser() user: CurrentUserPayload) {
        return this.classPostService.findAll(classSectionId, user);
    }

    @Delete(':id')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    remove(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
        return this.classPostService.remove(id, user);
    }
}
