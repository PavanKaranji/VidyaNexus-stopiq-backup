import { Module } from '@nestjs/common';
import { OnboardingModule } from '../onboarding';
import { OrganizationService } from './organization.service';
import { OrganizationController } from './organization.controller';

@Module({
    imports: [OnboardingModule],
    controllers: [OrganizationController],
    providers: [OrganizationService],
    exports: [OrganizationService],
})
export class OrganizationModule { }
