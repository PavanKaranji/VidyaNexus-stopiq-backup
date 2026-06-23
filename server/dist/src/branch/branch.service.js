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
exports.BranchService = void 0;
const common_1 = require("@nestjs/common");
const onboarding_1 = require("../onboarding");
const prisma_1 = require("../prisma");
let BranchService = class BranchService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async create(dto) {
        const branch = await this.prisma.branch.create({
            data: {
                ...dto,
                tenantId: dto.organizationId,
            },
            include: { organization: true, academicYears: true },
        });
        await this.onboardingService.markStepCompleted(dto.organizationId, 'BRANCH_CREATED', {
            branchId: branch.id,
        });
        return branch;
    }
    async findAll(organizationId) {
        return this.prisma.branch.findMany({
            where: organizationId ? { organizationId } : undefined,
            include: {
                organization: true,
                academicYears: { where: { isActive: true } },
                _count: { select: { users: true, assets: true } }
            },
        });
    }
    async findOne(id) {
        const branch = await this.prisma.branch.findUnique({
            where: { id },
            include: {
                organization: true,
                academicYears: true,
                _count: { select: { users: true, assets: true } }
            },
        });
        if (!branch) {
            throw new common_1.NotFoundException(`Branch with ID ${id} not found`);
        }
        return branch;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.branch.update({
            where: { id },
            data: dto,
            include: { organization: true, academicYears: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.branch.delete({ where: { id } });
    }
};
exports.BranchService = BranchService;
exports.BranchService = BranchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], BranchService);
//# sourceMappingURL=branch.service.js.map