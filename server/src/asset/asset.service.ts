import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma';
import { CreateAssetDto, UpdateAssetDto, BorrowAssetDto, ReturnAssetDto } from './dto';
import { AssetStatus } from '@prisma/client';

@Injectable()
export class AssetService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateAssetDto) {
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

    async findAll(branchId: string, categoryId?: string, status?: string) {
        return this.prisma.asset.findMany({
            where: {
                branchId,
                categoryId: categoryId || undefined,
                status: status ? (status as AssetStatus) : undefined,
            },
            include: { category: true, _count: { select: { borrows: true, maintenance: true } } },
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: string) {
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
            throw new NotFoundException(`Asset with ID ${id} not found`);
        }
        return asset;
    }

    async update(id: string, dto: UpdateAssetDto) {
        await this.findOne(id);
        return this.prisma.asset.update({
            where: { id },
            data: {
                name: dto.name,
                description: dto.description,
                location: dto.location,
                currentValue: dto.currentValue,
                status: dto.status as AssetStatus,
            },
            include: { category: true },
        });
    }

    async borrowAsset(dto: BorrowAssetDto) {
        const asset = await this.findOne(dto.assetId);

        // Check if asset is available
        const activeBorrow = await this.prisma.assetBorrowLog.findFirst({
            where: { assetId: dto.assetId, returnDate: null },
        });

        if (activeBorrow) {
            throw new BadRequestException('Asset is currently borrowed');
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

    async returnAsset(dto: ReturnAssetDto) {
        const borrowLog = await this.prisma.assetBorrowLog.findFirst({
            where: { id: dto.borrowLogId, returnDate: null },
        });

        if (!borrowLog) {
            throw new NotFoundException('Active borrow record not found');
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

    async createCategory(name: string, type?: string) {
        return this.prisma.assetCategory.create({
            data: { name, type },
        });
    }

    async remove(id: string) {
        const asset = await this.findOne(id);
        const activeBorrow = await this.prisma.assetBorrowLog.findFirst({
            where: { assetId: id, returnDate: null },
        });
        if (activeBorrow) {
            throw new BadRequestException('Cannot delete asset with active borrow');
        }
        return this.prisma.asset.delete({ where: { id } });
    }
}
