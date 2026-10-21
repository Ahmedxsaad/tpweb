import { Provider } from '@nestjs/common';
import { v4 } from 'uuid';

export const UUID = Symbol('UUID');

export type UuidGenerator = () => string;

export const uuidProvider: Provider<UuidGenerator> = {
  provide: UUID,
  useValue: v4,
};
