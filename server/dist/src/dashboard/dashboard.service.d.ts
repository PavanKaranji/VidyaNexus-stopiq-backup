import { PrismaService } from '../prisma';
export declare class DashboardService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    getStats(tenantId: string, role: string, userId: string): Promise<any>;
}
