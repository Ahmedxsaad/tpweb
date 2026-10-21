import { Controller, Get } from '@nestjs/common';
import { InjectionDemoService } from './injection-demo.service.js';

@Controller('injection-demo')
export class InjectionDemoController {
  constructor(private readonly injectionDemoService: InjectionDemoService) {}

  @Get()
  generateId(): { id: string } {
    return { id: this.injectionDemoService.generateId() };
  }
}
