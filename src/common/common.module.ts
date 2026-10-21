import { Global, Module } from '@nestjs/common';
import { UUID, uuidProvider } from './providers/uuid.provider.js';

@Global()
@Module({
  providers: [uuidProvider],
  exports: [UUID],
})
export class CommonModule {}
