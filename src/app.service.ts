import { Inject, Injectable } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import * as schema from './drizzle/db/schema';
import { User, users } from './drizzle/db/schema';
import { DB_TOKEN } from './drizzle/drizzle.provider';

@Injectable()
export class AppService {
  constructor(
    @Inject(DB_TOKEN)
    private db: PostgresJsDatabase<typeof schema>,
  ) {}
  getHello(): string {
    return 'Hello World';
  }

  async getUsers(): Promise<User[]> {
    return await this.db.select().from(users);
  }
}
