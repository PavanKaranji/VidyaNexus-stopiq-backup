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
exports.OrganizationService = void 0;
const common_1 = require("@nestjs/common");
const onboarding_1 = require("../onboarding");
const prisma_1 = require("../prisma");
let OrganizationService = class OrganizationService {
    prisma;
    onboardingService;
    constructor(prisma, onboardingService) {
        this.prisma = prisma;
        this.onboardingService = onboardingService;
    }
    async create(dto) {
        const organization = await this.prisma.organization.create({
            data: dto,
            include: { branches: true },
        });
        await this.onboardingService.initializeForOrganization(organization.id);
        return organization;
    }
    async findAll() {
        return this.prisma.organization.findMany({
            include: { branches: true },
        });
    }
    async findOne(id) {
        const org = await this.prisma.organization.findUnique({
            where: { id },
            include: { branches: true },
        });
        if (!org) {
            throw new common_1.NotFoundException(`Organization with ID ${id} not found`);
        }
        return org;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.organization.update({
            where: { id },
            data: dto,
            include: { branches: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.organization.delete({ where: { id } });
    }
};
exports.OrganizationService = OrganizationService;
exports.OrganizationService = OrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        onboarding_1.OnboardingService])
], OrganizationService);
//# sourceMappingURL=organization.service.js.map