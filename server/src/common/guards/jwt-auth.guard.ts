import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { FirebaseService } from '../../firebase';
import { PrismaService } from '../../prisma';
import { IS_PUBLIC_KEY } from '../decorators';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly firebaseService: FirebaseService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    const resolvedUser = await this.resolveRequestUser(token);
    request.user = resolvedUser;

    return true;
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  private async resolveRequestUser(token: string) {
    const firebaseUser = await this.tryResolveFirebaseUser(token);
    if (firebaseUser) {
      return firebaseUser;
    }

    const legacyUser = await this.tryResolveLegacyJwtUser(token);
    if (legacyUser) {
      return legacyUser;
    }

    throw new UnauthorizedException('Invalid or expired token');
  }

  private async tryResolveFirebaseUser(token: string) {
    try {
      const payload = await this.firebaseService.verifyIdToken(token);
      const user = await this.prisma.user.findFirst({
        where: {
          OR: [
            { firebaseUid: payload.uid },
            ...(payload.email ? [{ email: payload.email }] : []),
            ...(payload.phone_number ? [{ phone: payload.phone_number }] : []),
          ] as Prisma.UserWhereInput[],
          isActive: true,
        },
        include: {
          branch: true,
        },
      });

      if (!user) {
        throw new UnauthorizedException('No provisioned VidyaNexus user matches this Firebase account');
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
    } catch {
      return null;
    }
  }

  private async tryResolveLegacyJwtUser(token: string) {
    const secrets = [
      this.configService.get<string>('JWT_SECRET'),
      this.configService.get<string>('SUPABASE_JWT_SECRET'),
    ].filter((value): value is string => Boolean(value));

    for (const secret of secrets) {
      try {
        const payload = await this.jwtService.verifyAsync<Record<string, any>>(token, { secret });
        return this.resolveTenantContext(payload);
      } catch {
        // Continue through fallback secrets.
      }
    }

    return null;
  }

  private async resolveTenantContext(payload: Record<string, any>) {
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
      throw new UnauthorizedException('Token is missing user email');
    }

    const user = await this.prisma.user.findUnique({
      where: { email: payload.email },
      include: { branch: true },
    });

    if (!user) {
      throw new UnauthorizedException('User context not found');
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
}
