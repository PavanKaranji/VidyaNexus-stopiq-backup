import { CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { FirebaseService } from '../../firebase';
import { PrismaService } from '../../prisma';
export declare class JwtAuthGuard implements CanActivate {
    private readonly reflector;
    private readonly jwtService;
    private readonly configService;
    private readonly prisma;
    private readonly firebaseService;
    constructor(reflector: Reflector, jwtService: JwtService, configService: ConfigService, prisma: PrismaService, firebaseService: FirebaseService);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractTokenFromHeader;
    private resolveRequestUser;
    private tryResolveFirebaseUser;
    private tryResolveLegacyJwtUser;
    private resolveTenantContext;
}
