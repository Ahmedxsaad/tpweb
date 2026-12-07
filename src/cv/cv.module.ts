import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SkillModule } from '../skill/skill.module.js';
import { UserModule } from '../user/user.module.js';
import { CvController } from './cv.controller.js';
import { CvService } from './cv.service.js';
import { CvEntity } from './entities/cv.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([CvEntity]), UserModule, SkillModule],
  controllers: [CvController],
  providers: [CvService],
})
export class CvModule {}
