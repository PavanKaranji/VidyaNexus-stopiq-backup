import { type CurrentUserPayload } from '../common/decorators';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';
import { FeeConfigService } from './fee-config.service';
export declare class FeeConfigController {
    private readonly feeConfigService;
    constructor(feeConfigService: FeeConfigService);
    create(dto: CreateFeeConfigDto, user: CurrentUserPayload): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }>;
    findAll(branchId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }[]>;
    update(id: string, dto: UpdateFeeConfigDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        isActive: boolean;
        branchId: string;
        createdById: string | null;
        amount: import("@prisma/client/runtime/library").Decimal;
        frequency: import(".prisma/client").$Enums.FeeFrequency;
    }>;
}
