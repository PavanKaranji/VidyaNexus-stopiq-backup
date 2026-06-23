import { Module } from '@nestjs/common';
import { OnboardingModule } from '../onboarding';
import { BranchService } from './branch.service';
import { BranchController } from './branch.controller';

@Module({
    imports: [OnboardingModule],
    controllers: [BranchController],
    providers: [BranchService],
    exports: [BranchService],
})
export class BranchModule { }
