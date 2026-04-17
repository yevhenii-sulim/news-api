import { DrizzleService } from '~/drizzle/drizzle.service';
export declare class HealthService {
  private readonly drizzle;
  constructor(drizzle: DrizzleService);
  live(): {
    ok: boolean;
    service: string;
    timestamp: string;
  };
  ready(): Promise<{
    ok: boolean;
    db: boolean;
    timestamp: string;
  }>;
}
