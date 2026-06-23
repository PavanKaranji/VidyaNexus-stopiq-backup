import { Module } from '@nestjs/common';
import { ClassWindowController } from './class-window.controller';
import { ClassWindowService } from './class-window.service';

@Module({
  controllers: [ClassWindowController],
  providers: [ClassWindowService],
  exports: [ClassWindowService],
})
export class ClassWindowModule {}
