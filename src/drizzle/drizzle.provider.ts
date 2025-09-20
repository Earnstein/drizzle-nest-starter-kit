import { ConfigService } from '@nestjs/config';
import { drizzle, PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import * as postgres from 'postgres';
import * as schema from './db/schema';

export const DB_TOKEN = 'DRIZZLE_ORM';

export const drizzleProvider = [
  {
    provide: DB_TOKEN,
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const databaseUrl = configService.get<string>('DATABASE_URL');
      if (!databaseUrl) {
        throw new Error('DATABASE_URL is not set');
      }
      const client = postgres(databaseUrl, { prepare: false, max: 10 });
      const db = drizzle(client, { schema }) as PostgresJsDatabase<
        typeof schema
      >;
      return db;
    },
  },
];
