"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const uuid_1 = require("uuid");
const firebase_1 = require("../firebase");
const prisma_1 = require("../prisma");
let AuthService = AuthService_1 = class AuthService {
    prisma;
    jwtService;
    configService;
    firebaseService;
    logger = new common_1.Logger(AuthService_1.name);
    constructor(prisma, jwtService, configService, firebaseService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.firebaseService = firebaseService;
    }
    async login(dto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
            include: {
                branch: { include: { organization: true } },
            },
        });
        if (!user || !user.passwordHash) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        const tokens = await this.generateTokens(user);
        this.logger.warn(`Legacy password login used by ${user.id}. Firebase Auth should be the primary login path.`);
        return {
            user: this.mapSessionUser(user),
            ...tokens,
            authProvider: 'legacy-password',
        };
    }
    async authenticateWithFirebase(dto) {
        const decodedToken = await this.verifyFirebaseToken(dto.idToken);
        const user = await this.resolveUserForFirebaseIdentity(decodedToken.uid, {
            email: decodedToken.email,
            phone: decodedToken.phone_number,
            branchId: dto.branchId,
        });
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        this.logger.log(`Firebase session established for user ${user.id} (${user.email ?? user.phone ?? user.firebaseUid}) in tenant ${user.tenantId}`);
        return {
            user: this.mapSessionUser(user),
            authProvider: 'firebase',
            firebaseUid: user.firebaseUid,
        };
    }
    async register(dto) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (existingUser) {
            throw new common_1.ConflictException('Email already registered');
        }
        const branch = await this.prisma.branch.findUnique({
            where: { id: dto.branchId },
        });
        if (!branch) {
            throw new common_1.UnauthorizedException('Selected branch not found');
        }
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                passwordHash,
                role: dto.role,
                primaryBranchId: dto.branchId,
                phone: dto.phone,
                tenantId: branch.organizationId,
            },
            include: {
                branch: { include: { organization: true } },
            },
        });
        const tokens = await this.generateTokens(user);
        return {
            user: this.mapSessionUser(user),
            ...tokens,
            authProvider: 'legacy-password',
        };
    }
    async verifyOtp(dto) {
        const decodedToken = await this.verifyFirebaseToken(dto.idToken);
        const phone = decodedToken.phone_number;
        if (!phone) {
            throw new common_1.UnauthorizedException('No phone number attached to Firebase token');
        }
        const user = await this.resolveUserForFirebaseIdentity(decodedToken.uid, { phone });
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        return {
            user: this.mapSessionUser(user),
            authProvider: 'firebase',
            firebaseUid: user.firebaseUid,
        };
    }
    async refreshTokens(dto) {
        const storedToken = await this.prisma.userSession.findUnique({
            where: { refreshToken: dto.refreshToken },
            include: {
                user: {
                    include: {
                        branch: { include: { organization: true } },
                    },
                },
            },
        });
        if (!storedToken) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        if (storedToken.expiresAt < new Date()) {
            await this.prisma.userSession.delete({ where: { id: storedToken.id } });
            throw new common_1.UnauthorizedException('Refresh token expired');
        }
        await this.prisma.userSession.delete({ where: { id: storedToken.id } });
        const tokens = await this.generateTokens(storedToken.user);
        return {
            user: this.mapSessionUser(storedToken.user),
            ...tokens,
            authProvider: 'legacy-password',
        };
    }
    async logout(refreshToken) {
        await this.prisma.userSession.deleteMany({
            where: { refreshToken },
        });
        return { message: 'Logged out successfully' };
    }
    async validateUser(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            include: {
                branch: { include: { organization: true } },
            },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('User not found');
        }
        return this.mapSessionUser(user);
    }
    async verifyFirebaseToken(idToken) {
        try {
            return await this.firebaseService.verifyIdToken(idToken);
        }
        catch (error) {
            this.logger.error('Firebase token verification failed', error);
            throw new common_1.UnauthorizedException('Invalid Firebase token');
        }
    }
    async resolveUserForFirebaseIdentity(firebaseUid, identity) {
        const userByUid = await this.prisma.user.findUnique({
            where: { firebaseUid },
            include: {
                branch: { include: { organization: true } },
            },
        });
        if (userByUid) {
            return userByUid;
        }
        const whereCandidates = [];
        if (identity.email) {
            whereCandidates.push({ email: identity.email });
        }
        if (identity.phone) {
            whereCandidates.push({ phone: identity.phone });
        }
        if (!whereCandidates.length) {
            throw new common_1.UnauthorizedException('Firebase account is missing an email or phone number');
        }
        const matchedUser = await this.prisma.user.findFirst({
            where: {
                OR: whereCandidates,
                isActive: true,
                ...(identity.branchId ? { primaryBranchId: identity.branchId } : {}),
            },
            include: {
                branch: { include: { organization: true } },
            },
        });
        if (!matchedUser) {
            throw new common_1.UnauthorizedException('Firebase account is valid, but no provisioned user was found in VidyaNexus');
        }
        return this.prisma.user.update({
            where: { id: matchedUser.id },
            data: {
                firebaseUid,
                email: matchedUser.email ?? identity.email,
                phone: matchedUser.phone ?? identity.phone,
            },
            include: {
                branch: { include: { organization: true } },
            },
        });
    }
    async generateTokens(user) {
        const payload = {
            sub: user.id,
            email: user.email || '',
            role: user.role || '',
            branchId: user.primaryBranchId || '',
            organizationId: user.tenantId,
            tenantId: user.tenantId,
        };
        const accessToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_SECRET'),
            expiresIn: this.configService.get('JWT_EXPIRES_IN') || '15m',
        });
        const refreshTokenValue = (0, uuid_1.v4)();
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);
        await this.prisma.userSession.create({
            data: {
                userId: user.id,
                tenantId: user.tenantId,
                refreshToken: refreshTokenValue,
                expiresAt,
            },
        });
        return {
            accessToken,
            refreshToken: refreshTokenValue,
            expiresIn: this.configService.get('JWT_EXPIRES_IN') || '15m',
        };
    }
    mapSessionUser(user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            firebaseUid: user.firebaseUid,
            branchId: user.primaryBranchId,
            branchName: user.branch?.name || '',
            organizationId: user.tenantId,
            tenantId: user.tenantId,
            organizationName: user.branch?.organization?.name || `Tenant ${user.tenantId}`,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        firebase_1.FirebaseService])
], AuthService);
//# sourceMappingURL=auth.service.js.map