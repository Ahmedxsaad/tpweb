import { Test, TestingModule } from '@nestjs/testing';
import { UUID } from '../common/providers/uuid.provider.js';
import { InjectionDemoService } from './injection-demo.service.js';

describe('InjectionDemoService', () => {
  let service: InjectionDemoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InjectionDemoService,
        { provide: UUID, useValue: () => 'fixed-id' },
      ],
    }).compile();

    service = module.get(InjectionDemoService);
  });

  it('returns the id produced by the injected uuid generator', () => {
    expect(service.generateId()).toBe('fixed-id');
  });
});
