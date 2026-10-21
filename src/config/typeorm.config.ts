import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const typeOrmConfig = (config: ConfigService): TypeOrmModuleOptions => ({
  type: 'better-sqlite3',
  database: config.getOrThrow<string>('DB_DATABASE'),
  autoLoadEntities: true,
  synchronize: true,
});
