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
exports.JwtAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const jwt_1 = require("@nestjs/jwt");
const firebase_1 = require("../../firebase");
const prisma_1 = require("../../prisma");
const decorators_1 = require("../decorators");
let JwtAuthGuard = class JwtAuthGuard {
    reflector;
    jwtService;
    configService;
    prisma;
    firebaseService;
    constructor(reflector, jwtService, configService, prisma, firebaseService) {
        this.reflector = reflector;
        this.jwtService = jwtService;
        this.configService = configService;
        this.prisma = prisma;
        this.firebaseService = firebaseService;
    }
    async canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(decorators_1.IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        if (!token) {
            throw new common_1.UnauthorizedException('No token provided');
        }
        const resolvedUser = await this.resolveRequestUser(token);
        request.user = resolvedUser;
        return true;
    }
    extractTokenFromHeader(request) {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
    async resolveRequestUser(token) {
        const firebaseUser = await this.tryResolveFirebaseUser(token);
        if (firebaseUser) {
            return firebaseUser;
        }
        const legacyUser = await this.tryResolveLegacyJwtUser(token);
        if (legacyUser) {
            return legacyUser;
        }
        throw new common_1.UnauthorizedException('Invalid or expired token');
    }
    async tryResolveFirebaseUser(token) {
        try {
            const payload = await this.firebaseService.verifyIdToken(token);
            const user = await this.prisma.user.findFirst({
                where: {
                    OR: [
                        { firebaseUid: payload.uid },
                        ...(payload.email ? [{ email: payload.email }] : []),
                        ...(payload.phone_number ? [{ phone: payload.phone_number }] : []),
                    ],
                    isActive: true,
                },
                include: {
                    branch: true,
                },
            });
            if (!user) {
                throw new common_1.UnauthorizedException('No provisioned VidyaNexus user matches this Firebase account');
            }
            if (!user.firebaseUid) {
                await this.prisma.user.update({
                    where: { id: user.id },
                    data: { firebaseUid: payload.uid },
                });
            }
            return {
                userId: user.id,
                firebaseUid: payload.uid,
                branchId: user.primaryBranchId,
                organizationId: user.branch?.organizationId ?? user.tenantId,
                tenantId: user.tenantId,
                role: user.role,
                email: user.email ?? payload.email,
            };
        }
        catch {
            return null;
        }
    }
    async tryResolveLegacyJwtUser(token) {
        const secrets = [
            this.configService.get('JWT_SECRET'),
            this.configService.get('SUPABASE_JWT_SECRET'),
        ].filter((value) => Boolean(value));
        for (const secret of secrets) {
            try {
                const payload = await this.jwtService.verifyAsync(token, { secret });
                return this.resolveTenantContext(payload);
            }
            catch {
            }
        }
        return null;
    }
    async resolveTenantContext(payload) {
        if (payload.branchId && (payload.organizationId || payload.tenantId)) {
            return {
                userId: payload.sub,
                firebaseUid: payload.firebaseUid,
                branchId: payload.branchId,
                organizationId: payload.organizationId ?? payload.tenantId,
                tenantId: payload.tenantId ?? payload.organizationId,
                role: payload.role,
                email: payload.email,
            };
        }
        if (!payload.email) {
            throw new common_1.UnauthorizedException('Token is missing user email');
        }
        const user = await this.prisma.user.findUnique({
            where: { email: payload.email },
            include: { branch: true },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('User context not found');
        }
        return {
            userId: user.id,
            firebaseUid: user.firebaseUid,
            branchId: user.primaryBranchId,
            organizationId: user.branch?.organizationId ?? user.tenantId,
            tenantId: user.tenantId,
            role: user.role,
            email: user.email,
        };
    }
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        jwt_1.JwtService,
        config_1.ConfigService,
        prisma_1.PrismaService,
        firebase_1.FirebaseService])
], JwtAuthGuard);
//# sourceMappingURL=jwt-auth.guard.js.map