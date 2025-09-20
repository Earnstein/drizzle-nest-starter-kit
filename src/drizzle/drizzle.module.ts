import { Module } from '@nestjs/common';
import { DB_TOKEN, drizzleProvider } from './drizzle.provider';

@Module({
  providers: [...drizzleProvider],
  exports: [DB_TOKEN],
})
export class DrizzleModule {}
