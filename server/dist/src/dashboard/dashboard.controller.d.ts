import type { CurrentUserPayload } from '../common/decorators';
import { DashboardService } from './dashboard.service';
import type { Request } from 'express';
export declare class DashboardController {
    private readonly dashboardService;
    private readonly logger;
    constructor(dashboardService: DashboardService);
    getStats(user: CurrentUserPayload, req: Request): Promise<any>;
}
