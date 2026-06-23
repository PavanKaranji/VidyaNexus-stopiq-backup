import { AuthService } from './auth.service';
import { FirebaseAuthDto, LoginDto, RefreshTokenDto, RegisterDto, VerifyOtpDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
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
    logout(dto: RefreshTokenDto): Promise<{
        message: string;
    }>;
    getProfile(user: CurrentUserPayload): Promise<{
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
}
