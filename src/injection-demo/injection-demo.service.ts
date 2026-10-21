import { Inject, Injectable } from '@nestjs/common';
import { UUID, type UuidGenerator } from '../common/providers/uuid.provider.js';

@Injectable()
export class InjectionDemoService {
  constructor(@Inject(UUID) private readonly uuid: UuidGenerator) {}

  generateId(): string {
    return this.uuid();
  }
}
