import { Module } from '@nestjs/common';
import { OnboardingModule } from '../onboarding';
import { FeeConfigController } from './fee-config.controller';
import { FeeConfigService } from './fee-config.service';

@Module({
  imports: [OnboardingModule],
  controllers: [FeeConfigController],
  providers: [FeeConfigService],
  exports: [FeeConfigService],
})
export class FeeConfigModule {}
