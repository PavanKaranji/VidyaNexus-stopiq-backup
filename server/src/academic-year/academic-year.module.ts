import { Module } from '@nestjs/common';
import { OnboardingModule } from '../onboarding';
import { AcademicYearService } from './academic-year.service';
import { AcademicYearController } from './academic-year.controller';

@Module({
    imports: [OnboardingModule],
    controllers: [AcademicYearController],
    providers: [AcademicYearService],
    exports: [AcademicYearService],
})
export class AcademicYearModule { }
