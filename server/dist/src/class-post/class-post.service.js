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
exports.ClassPostService = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../prisma");
let ClassPostService = class ClassPostService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, user) {
        return this.prisma.classPost.create({
            data: {
                ...dto,
                tenantId: user.tenantId,
                createdById: user.userId,
            },
            include: { createdBy: { select: { name: true, role: true } } }
        });
    }
    async findAll(classSectionId, user) {
        return this.prisma.classPost.findMany({
            where: {
                tenantId: user.tenantId,
                classSectionId,
            },
            include: {
                createdBy: { select: { name: true, role: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async remove(id, user) {
        const post = await this.prisma.classPost.findUnique({
            where: { id, tenantId: user.tenantId }
        });
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        if (post.createdById !== user.userId && !['PRINCIPAL', 'ORG_ADMIN'].includes(user.role)) {
            throw new common_1.ForbiddenException('You can only delete your own posts');
        }
        return this.prisma.classPost.delete({ where: { id } });
    }
};
exports.ClassPostService = ClassPostService;
exports.ClassPostService = ClassPostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ClassPostService);
//# sourceMappingURL=class-post.service.js.map