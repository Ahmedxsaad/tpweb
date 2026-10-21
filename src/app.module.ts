import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { typeOrmConfig } from './config/typeorm.config.js';
import { InjectionDemoModule } from './injection-demo/injection-demo.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: typeOrmConfig,
    }),
    CommonModule,
    InjectionDemoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
