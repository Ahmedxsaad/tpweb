import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommonModule } from './common/common.module.js';
import { typeOrmConfig } from './config/typeorm.config.js';
import { InjectionDemoModule } from './injection-demo/injection-demo.module.js';
import { TodoModule } from './todo/todo.module.js';
import { UserModule } from './user/user.module.js';
import { SkillModule } from './skill/skill.module.js';
import { CvModule } from './cv/cv.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: typeOrmConfig,
    }),
    CommonModule,
    InjectionDemoModule,
    TodoModule,
    UserModule,
    SkillModule,
    CvModule,
    AuthModule,
  ],
})
export class AppModule {}
