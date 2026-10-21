import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { InjectionDemoModule } from './injection-demo/injection-demo.module.js';

@Module({
  imports: [CommonModule, InjectionDemoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
