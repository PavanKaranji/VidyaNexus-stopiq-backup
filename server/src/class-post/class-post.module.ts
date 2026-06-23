import { Module } from '@nestjs/common';
import { ClassPostController } from './class-post.controller';
import { ClassPostService } from './class-post.service';

@Module({
  controllers: [ClassPostController],
  providers: [ClassPostService]
})
export class ClassPostModule {}
