import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as postgres from 'postgres';
import * as schema from './db/schema';
import { Database } from './db/types';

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
      const db = drizzle(client, { schema }) as Database;
      return db;
    },
  },
];
