import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UserRole, type User } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { FirebaseService } from '../firebase';
import { PrismaService } from '../prisma';
import {
  FirebaseAuthDto,
  LoginDto,
  RefreshTokenDto,
  RegisterDto,
  VerifyOtpDto,
} from './dto';

interface TokenPayload {
  sub: string;
  email: string;
  role: string;
  branchId: string;
  organizationId: string;
  tenantId: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly firebaseService: FirebaseService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: {
        branch: { include: { organization: true } },
      },
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    const tokens = await this.generateTokens(user);
    this.logger.warn(
      `Legacy password login used by ${user.id}. Firebase Auth should be the primary login path.`,
    );

    return {
      user: this.mapSessionUser(user),
      ...tokens,
      authProvider: 'legacy-password',
    };
  }

  async authenticateWithFirebase(dto: FirebaseAuthDto) {
    const decodedToken = await this.verifyFirebaseToken(dto.idToken);
    const user = await this.resolveUserForFirebaseIdentity(decodedToken.uid, {
      email: decodedToken.email,
      phone: decodedToken.phone_number,
      branchId: dto.branchId,
    });

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    this.logger.log(
      `Firebase session established for user ${user.id} (${user.email ?? user.phone ?? user.firebaseUid}) in tenant ${user.tenantId}`,
    );

    return {
      user: this.mapSessionUser(user),
      authProvider: 'firebase',
      firebaseUid: user.firebaseUid,
    };
  }

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const branch = await this.prisma.branch.findUnique({
      where: { id: dto.branchId },
    });

    if (!branch) {
      throw new UnauthorizedException('Selected branch not found');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        passwordHash,
        role: dto.role as UserRole,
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

  async verifyOtp(dto: VerifyOtpDto) {
    const decodedToken = await this.verifyFirebaseToken(dto.idToken);
    const phone = decodedToken.phone_number;

    if (!phone) {
      throw new UnauthorizedException('No phone number attached to Firebase token');
    }

    const user = await this.resolveUserForFirebaseIdentity(decodedToken.uid, { phone });

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    return {
      user: this.mapSessionUser(user),
      authProvider: 'firebase',
      firebaseUid: user.firebaseUid,
    };
  }

  async refreshTokens(dto: RefreshTokenDto) {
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
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (storedToken.expiresAt < new Date()) {
      await this.prisma.userSession.delete({ where: { id: storedToken.id } });
      throw new UnauthorizedException('Refresh token expired');
    }

    await this.prisma.userSession.delete({ where: { id: storedToken.id } });

    const tokens = await this.generateTokens(storedToken.user);
    return {
      user: this.mapSessionUser(storedToken.user),
      ...tokens,
      authProvider: 'legacy-password',
    };
  }

  async logout(refreshToken: string) {
    await this.prisma.userSession.deleteMany({
      where: { refreshToken },
    });
    return { message: 'Logged out successfully' };
  }

  async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        branch: { include: { organization: true } },
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.mapSessionUser(user);
  }

  private async verifyFirebaseToken(idToken: string) {
    try {
      return await this.firebaseService.verifyIdToken(idToken);
    } catch (error) {
      this.logger.error('Firebase token verification failed', error);
      throw new UnauthorizedException('Invalid Firebase token');
    }
  }

  private async resolveUserForFirebaseIdentity(
    firebaseUid: string,
    identity: { email?: string; phone?: string; branchId?: string },
  ) {
    const userByUid = await this.prisma.user.findUnique({
      where: { firebaseUid },
      include: {
        branch: { include: { organization: true } },
      },
    });

    if (userByUid) {
      return userByUid;
    }

    const whereCandidates: Prisma.UserWhereInput[] = [];
    if (identity.email) {
      whereCandidates.push({ email: identity.email });
    }
    if (identity.phone) {
      whereCandidates.push({ phone: identity.phone });
    }

    if (!whereCandidates.length) {
      throw new UnauthorizedException('Firebase account is missing an email or phone number');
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
      throw new UnauthorizedException(
        'Firebase account is valid, but no provisioned user was found in VidyaNexus',
      );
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

  private async generateTokens(user: User) {
    const payload: TokenPayload = {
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

    const refreshTokenValue = uuidv4();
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

  private mapSessionUser(user: User & { branch?: { name: string; organization?: { name: string } } | null }) {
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
}
