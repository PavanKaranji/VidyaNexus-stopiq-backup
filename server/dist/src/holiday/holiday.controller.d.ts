import { type CurrentUserPayload } from '../common/decorators';
import { CreateHolidayDto } from './dto';
import { HolidayService } from './holiday.service';
export declare class HolidayController {
    private readonly holidayService;
    constructor(holidayService: HolidayService);
    create(dto: CreateHolidayDto, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string | null;
        description: string | null;
        title: string;
        date: Date;
    }>;
    findAll(branchId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        branchId: string;
        createdById: string | null;
        description: string | null;
        title: string;
        date: Date;
    }[]>;
}
