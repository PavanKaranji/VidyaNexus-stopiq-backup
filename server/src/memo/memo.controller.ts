import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { MemoService } from './memo.service';
import { CreateMemoDto } from './dto';
import { Roles, CurrentUser } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('memos')
export class MemoController {
    constructor(private readonly memoService: MemoService) { }

    @Post()
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL, UserRole.TEACHER)
    create(
        @Body() dto: CreateMemoDto,
        @CurrentUser() user: CurrentUserPayload,
    ) {
        return this.memoService.create(dto, user.userId);
    }

    @Get()
    findAll(@CurrentUser() user: CurrentUserPayload) {
        return this.memoService.findAll(user.userId, user.role);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.memoService.findOne(id);
    }

    @Get(':id/acknowledgements')
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL, UserRole.TEACHER)
    getAcknowledgements(@Param('id') id: string) {
        return this.memoService.getAcknowledgementStatus(id);
    }

    @Post(':id/acknowledge')
    acknowledge(
        @Param('id') id: string,
        @CurrentUser() user: CurrentUserPayload,
    ) {
        return this.memoService.acknowledge(id, user.userId);
    }

    @Delete(':id')
    @Roles(UserRole.ORG_ADMIN, UserRole.PRINCIPAL)
    remove(@Param('id') id: string) {
        return this.memoService.remove(id);
    }
}
