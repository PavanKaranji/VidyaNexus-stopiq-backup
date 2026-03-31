import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma';
import { LoginDto, RefreshTokenDto, RegisterDto } from './dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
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
    logout(refreshToken: string): Promise<{
        message: string;
    }>;
    validateUser(userId: string): Promise<({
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
    private generateTokens;
}
