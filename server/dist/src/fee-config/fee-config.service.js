"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeeConfigService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
const onboarding_1 = require("../onboarding");
let FeeConfigService = class FeeConfigService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async create(dto, actorUserId) {
        const branch = await this.prisma.branch.findUnique({
            where: { id: dto.branchId },
        });
        if (!branch) {
            throw new common_1.NotFoundException('Branch not found');
        }
        await this.onboardingService.ensureStepReady(branch.organizationId, 'FEES_CONFIGURED');
        const feeConfig = await this.prisma.feeConfig.create({
            data: {
                tenantId: branch.organizationId,
                branchId: dto.branchId,
                name: dto.name,
                amount: dto.amount,
                frequency: dto.frequency,
                createdById: actorUserId,
            },
        });
        await this.onboardingService.markStepCompleted(branch.organizationId, 'FEES_CONFIGURED', {
            branchId: dto.branchId,
            feeConfigId: feeConfig.id,
        });
        return feeConfig;
    }
    async findAll(branchId) {
        return this.prisma.feeConfig.findMany({
            where: { branchId },
            orderBy: [{ isActive: 'desc' }, { name: 'asc' }],
        });
    }
    async update(id, dto) {
        const feeConfig = await this.prisma.feeConfig.findUnique({
            where: { id },
            include: { branch: true },
        });
        if (!feeConfig) {
            throw new common_1.NotFoundException('Fee configuration not found');
        }
        return this.prisma.feeConfig.update({
            where: { id },
            data: dto,
        });
    }
};
exports.FeeConfigService = FeeConfigService;
exports.FeeConfigService = FeeConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], FeeConfigService);
//# sourceMappingURL=fee-config.service.js.map