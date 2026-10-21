import { Module } from '@nestjs/common';
import { InjectionDemoController } from './injection-demo.controller.js';
import { InjectionDemoService } from './injection-demo.service.js';

@Module({
  controllers: [InjectionDemoController],
  providers: [InjectionDemoService],
})
export class InjectionDemoModule {}
