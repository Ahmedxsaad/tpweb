import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SkillEntity } from '../skill/entities/skill.entity.js';
import { CvEntity } from './entities/cv.entity.js';
import { CvService } from './cv.service.js';
import { CvController } from './cv.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([CvEntity, SkillEntity])],
  controllers: [CvController],
  providers: [CvService],
  exports: [CvService],
})
export class CvModule {}
