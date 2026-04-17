import { Injectable } from '@nestjs/common';

import { sql } from 'drizzle-orm';

import { DrizzleService } from '~/drizzle/drizzle.service';

@Injectable()
export class HealthService {
  constructor(private readonly drizzle: DrizzleService) {}

  live() {
    return {
      ok: true,
      service: 'news-api',
      timestamp: new Date().toISOString(),
    };
  }

  async ready() {
    const status = {
      ok: true,
      db: false,
      timestamp: new Date().toISOString(),
    };

    // ✅ DB check
    try {
      await this.drizzle.db.execute(sql`SELECT 1`);
      status.db = true;
    } catch {
      status.ok = false;
    }

    return status;
  }
}
