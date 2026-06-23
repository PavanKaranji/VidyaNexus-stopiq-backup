import { EventService } from './event.service';
import { CreateEventDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class EventController {
    private readonly eventService;
    constructor(eventService: EventService);
    create(createEventDto: CreateEventDto, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        endDate: Date | null;
        createdById: string;
        description: string | null;
        title: string;
        eventDate: Date;
    }>;
    findAll(user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        endDate: Date | null;
        createdById: string;
        description: string | null;
        title: string;
        eventDate: Date;
    }[]>;
    getUpcoming(user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        endDate: Date | null;
        createdById: string;
        description: string | null;
        title: string;
        eventDate: Date;
    }[]>;
    remove(id: string, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        endDate: Date | null;
        createdById: string;
        description: string | null;
        title: string;
        eventDate: Date;
    }>;
}
