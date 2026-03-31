import { AuthService } from './auth.service';
import { LoginDto, RefreshTokenDto, RegisterDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            branchId: string;
            branchName: string;
            organizationName: string;
        };
    }>;
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            branchId: string;
            branchName: string;
            organizationName: string;
        };
    }>;
    refreshTokens(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: any;
        user: {
            id: string;
            name: string;
            email: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            branchId: string;
            branchName: string;
            organizationName: string;
        };
    }>;
    logout(dto: RefreshTokenDto): Promise<{
        message: string;
    }>;
    getProfile(user: CurrentUserPayload): Promise<({
        branch: {
            id: string;
            name: string;
            createdAt: Date;
            organizationId: string;
            address: string | null;
            syllabusType: import(".prisma/client").$Enums.SyllabusType;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        branchId: string;
        isActive: boolean;
        phone: string | null;
        email: string | null;
        passwordHash: string | null;
        role: import(".prisma/client").$Enums.UserRole;
        updatedAt: Date;
    }) | null>;
}
