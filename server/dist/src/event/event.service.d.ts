import { PrismaService } from '../prisma';
import { CreateEventDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class EventService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateEventDto, user: CurrentUserPayload): Promise<{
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
