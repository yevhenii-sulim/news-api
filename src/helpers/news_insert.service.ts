import { Injectable } from '@nestjs/common';

import {
  UkrArticleInsert,
  ukrArticleTable,
  WorldArticleInsert,
  worldArticleTable,
} from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';
import { UkrNewsReturningType, WorldNewsReturningType } from '~/types';

@Injectable()
export class NewsInsertService {
  constructor(private readonly drizzle: DrizzleService) {}

  async insertUkrArticles(result: UkrArticleInsert[]): Promise<UkrNewsReturningType[]> {
    const inserted = await this.drizzle.db
      .insert(ukrArticleTable)
      .values(result)
      .onConflictDoNothing({
        target: [ukrArticleTable.link, ukrArticleTable.external_id, ukrArticleTable.source_url],
      })
      .returning({
        id: ukrArticleTable.id,
        title: ukrArticleTable.title,
        description: ukrArticleTable.description,
      });
    return inserted;
  }

  async insertWorldArticles(result: WorldArticleInsert[]): Promise<WorldNewsReturningType[]> {
    const inserted = await this.drizzle.db
      .insert(worldArticleTable)
      .values(result)
      .onConflictDoNothing({
        target: [
          worldArticleTable.link,
          worldArticleTable.external_id,
          worldArticleTable.source_name,
        ],
      })
      .returning({
        id: worldArticleTable.id,
        title: worldArticleTable.title,
        category: worldArticleTable.category,
        description: worldArticleTable.description,
      });
    return inserted;
  }
}
