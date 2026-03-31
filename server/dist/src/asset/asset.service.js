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
exports.AssetService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let AssetService = class AssetService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const assetCode = `AST-${Date.now().toString(36).toUpperCase()}`;
        return this.prisma.asset.create({
            data: {
                assetCode,
                categoryId: dto.categoryId,
                branchId: dto.branchId,
                name: dto.name,
                description: dto.description,
                purchaseDate: dto.purchaseDate ? new Date(dto.purchaseDate) : undefined,
                purchaseCost: dto.purchaseCost || 0,
                currentValue: dto.currentValue || dto.purchaseCost || 0,
                location: dto.location,
            },
            include: { category: true, branch: true },
        });
    }
    async findAll(branchId, categoryId, status) {
        return this.prisma.asset.findMany({
            where: {
                branchId,
                categoryId: categoryId || undefined,
                status: status ? status : undefined,
            },
            include: { category: true, _count: { select: { borrows: true, maintenance: true } } },
            orderBy: { name: 'asc' },
        });
    }
    async findOne(id) {
        const asset = await this.prisma.asset.findUnique({
            where: { id },
            include: {
                category: true,
                branch: true,
                borrows: { take: 10, orderBy: { issueDate: 'desc' } },
                maintenance: { take: 10, orderBy: { date: 'desc' } },
            },
        });
        if (!asset) {
            throw new common_1.NotFoundException(`Asset with ID ${id} not found`);
        }
        return asset;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.asset.update({
            where: { id },
            data: {
                name: dto.name,
                description: dto.description,
                location: dto.location,
                currentValue: dto.currentValue,
                status: dto.status,
            },
            include: { category: true },
        });
    }
    async borrowAsset(dto) {
        const asset = await this.findOne(dto.assetId);
        const activeBorrow = await this.prisma.assetBorrowLog.findFirst({
            where: { assetId: dto.assetId, returnDate: null },
        });
        if (activeBorrow) {
            throw new common_1.BadRequestException('Asset is currently borrowed');
        }
        return this.prisma.assetBorrowLog.create({
            data: {
                assetId: dto.assetId,
                borrowerId: dto.borrowerId,
                borrowerName: dto.borrowerName,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                notes: dto.notes,
            },
            include: { asset: true },
        });
    }
    async returnAsset(dto) {
        const borrowLog = await this.prisma.assetBorrowLog.findFirst({
            where: { id: dto.borrowLogId, returnDate: null },
        });
        if (!borrowLog) {
            throw new common_1.NotFoundException('Active borrow record not found');
        }
        return this.prisma.assetBorrowLog.update({
            where: { id: dto.borrowLogId },
            data: {
                returnDate: new Date(),
                notes: dto.notes,
            },
            include: { asset: true },
        });
    }
    async getCategories() {
        return this.prisma.assetCategory.findMany({
            include: { _count: { select: { assets: true } } },
        });
    }
    async createCategory(name, type) {
        return this.prisma.assetCategory.create({
            data: { name, type },
        });
    }
    async remove(id) {
        const asset = await this.findOne(id);
        const activeBorrow = await this.prisma.assetBorrowLog.findFirst({
            where: { assetId: id, returnDate: null },
        });
        if (activeBorrow) {
            throw new common_1.BadRequestException('Cannot delete asset with active borrow');
        }
        return this.prisma.asset.delete({ where: { id } });
    }
};
exports.AssetService = AssetService;
exports.AssetService = AssetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AssetService);
//# sourceMappingURL=asset.service.js.map