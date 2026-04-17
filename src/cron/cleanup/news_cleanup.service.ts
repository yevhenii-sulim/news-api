import { Injectable } from '@nestjs/common';

import { lt, sql } from 'drizzle-orm';

import { ukrArticleTable, worldArticleTable } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';

@Injectable()
export class NewsCleanupService {
  constructor(private readonly drizzle: DrizzleService) {}

  async process(scope: 'ukr' | 'world'): Promise<void> {
    if (scope === 'ukr') {
      await this.drizzle.db
        .delete(ukrArticleTable)
        .where(lt(ukrArticleTable.pub_date, sql`now() - interval '14 days'`));
      return;
    }

    await this.drizzle.db
      .delete(worldArticleTable)
      .where(lt(worldArticleTable.pub_date, sql`NOW() - INTERVAL '14 days'`));
  }
}
