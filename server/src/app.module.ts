import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';

import { PrismaModule } from './prisma';
import { AuthModule } from './auth';
import { OrganizationModule } from './organization';
import { BranchModule } from './branch';
import { AcademicYearModule } from './academic-year';
import { StudentModule } from './student';
import { AttendanceModule } from './attendance';
import { InvoiceModule } from './invoice';
import { AssetModule } from './asset';
import { MemoModule } from './memo';

import { JwtAuthGuard, RolesGuard } from './common/guards';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({ global: true }),
    PrismaModule,
    AuthModule,
    OrganizationModule,
    BranchModule,
    AcademicYearModule,
    StudentModule,
    AttendanceModule,
    InvoiceModule,
    AssetModule,
    MemoModule,
  ],
  providers: [
    // Global guards - applied to all routes
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule { }
