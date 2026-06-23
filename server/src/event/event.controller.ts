import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto';
import { JwtAuthGuard, TenantGuard } from '../common/guards';
import { CurrentUser, Roles } from '../common/decorators';
import type { CurrentUserPayload } from '../common/decorators';
import { UserRole } from '@prisma/client';

@Controller('events')
@UseGuards(JwtAuthGuard, TenantGuard)
export class EventController {
    constructor(private readonly eventService: EventService) {}

    @Post()
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    create(@Body() createEventDto: CreateEventDto, @CurrentUser() user: CurrentUserPayload) {
        return this.eventService.create(createEventDto, user);
    }

    @Get()
    findAll(@CurrentUser() user: CurrentUserPayload) {
        return this.eventService.findAll(user);
    }

    @Get('upcoming')
    getUpcoming(@CurrentUser() user: CurrentUserPayload) {
        return this.eventService.getUpcoming(user);
    }

    @Delete(':id')
    @Roles(UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ORG_ADMIN)
    remove(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
        return this.eventService.remove(id, user);
    }
}
