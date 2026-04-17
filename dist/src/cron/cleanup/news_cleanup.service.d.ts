import { DrizzleService } from '~/drizzle/drizzle.service';
export declare class NewsCleanupService {
  private readonly drizzle;
  constructor(drizzle: DrizzleService);
  process(scope: 'ukr' | 'world'): Promise<void>;
}
