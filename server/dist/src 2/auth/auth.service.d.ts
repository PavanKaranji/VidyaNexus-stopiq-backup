import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { FirebaseService } from '../firebase';
import { PrismaService } from '../prisma';
import { FirebaseAuthDto, LoginDto, RefreshTokenDto, RegisterDto, VerifyOtpDto } from './dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    private readonly firebaseService;
    private readonly logger;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, firebaseService: FirebaseService);
    login(dto: LoginDto): Promise<{
        authProvider: string;
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
            firebaseUid: string | null;
            branchId: string | null;
            branchName: string;
            organizationId: string;
            tenantId: string;
            organizationName: string;
        };
    }>;
    authenticateWithFirebase(dto: FirebaseAuthDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
            firebaseUid: string | null;
            branchId: string | null;
            branchName: string;
            organizationId: string;
            tenantId: string;
            organizationName: string;
        };
        authProvider: string;
        firebaseUid: string | null;
    }>;
    register(dto: RegisterDto): Promise<{
        authProvider: string;
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
            firebaseUid: string | null;
            branchId: string | null;
            branchName: string;
            organizationId: string;
            tenantId: string;
            organizationName: string;
        };
    }>;
    verifyOtp(dto: VerifyOtpDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
            firebaseUid: string | null;
            branchId: string | null;
            branchName: string;
            organizationId: string;
            tenantId: string;
            organizationName: string;
        };
        authProvider: string;
        firebaseUid: string | null;
    }>;
    refreshTokens(dto: RefreshTokenDto): Promise<{
        authProvider: string;
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole | null;
            firebaseUid: string | null;
            branchId: string | null;
            branchName: string;
            organizationId: string;
            tenantId: string;
            organizationName: string;
        };
    }>;
    logout(refreshToken: string): Promise<{
        message: string;
    }>;
    validateUser(userId: string): Promise<{
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        role: import(".prisma/client").$Enums.UserRole | null;
        firebaseUid: string | null;
        branchId: string | null;
        branchName: string;
        organizationId: string;
        tenantId: string;
        organizationName: string;
    }>;
    private verifyFirebaseToken;
    private resolveUserForFirebaseIdentity;
    private generateTokens;
    private mapSessionUser;
}
