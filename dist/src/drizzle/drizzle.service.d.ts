import { OnModuleDestroy } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema';
export declare class DrizzleService implements OnModuleDestroy {
  private readonly pool;
  readonly db: NodePgDatabase<typeof schema>;
  constructor();
  onModuleDestroy(): Promise<void>;
}
