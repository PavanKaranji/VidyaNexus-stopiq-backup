import { type CurrentUserPayload } from '../common/decorators';
import { CreateFeeConfigDto, UpdateFeeConfigDto } from './dto';
import { FeeConfigService } from './fee-config.service';
export declare class FeeConfigController {
    private readonly feeConfigService;
    constructor(feeConfigService: FeeConfigService);
    create(dto: CreateFeeConfigDto, user: CurrentUserPayload): Promise<any>;
    findAll(branchId: string): Promise<any>;
    update(id: string, dto: UpdateFeeConfigDto): Promise<any>;
}
