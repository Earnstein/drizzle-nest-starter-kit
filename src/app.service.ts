import { Inject, Injectable } from '@nestjs/common';
import { User, users } from './drizzle/db/schema';
import { Database } from './drizzle/db/types';
import { DB_TOKEN } from './drizzle/drizzle.provider';

@Injectable()
export class AppService {
  constructor(@Inject(DB_TOKEN) private db: Database) {}
  getHello(): string {
    return 'Hello World';
  }

  async getUsers(): Promise<User[]> {
    return await this.db.select().from(users);
  }
}
