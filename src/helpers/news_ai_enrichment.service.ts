import { Injectable } from '@nestjs/common';

import { eq } from 'drizzle-orm';

import { AiService } from '~/ai/ai.service';
import { ukrArticleTable, worldArticleTable } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';

@Injectable()
export class NewsAiEnrichmentService {
  constructor(
    private readonly drizzle: DrizzleService,
    private readonly ai: AiService
  ) {}

  async enrichUkrArticles(
    inserted: Array<{ id: string; title: string; description: string }>
  ): Promise<void> {
    for (const article of inserted) {
      try {
        const category = await this.ai.classifyArticle(article.title, article.description);

        await this.drizzle.db
          .update(ukrArticleTable)
          .set({ category })
          .where(eq(ukrArticleTable.id, article.id));
      } catch {
        await this.drizzle.db
          .update(ukrArticleTable)
          .set({ category: 'world' })
          .where(eq(ukrArticleTable.id, article.id));
      }
    }
  }

  async enrichWorldArticles(
    inserted: Array<{ id: string; title: string; description: string; category: string }>
  ): Promise<void> {
    for (const article of inserted) {
      try {
        const enriched = await this.ai.enrichWorldArticle(article.title, article.description);

        await this.drizzle.db
          .update(worldArticleTable)
          .set({ category: enriched.category, title: enriched.title })
          .where(eq(worldArticleTable.id, article.id));
      } catch {
        await this.drizzle.db
          .update(worldArticleTable)
          .set({ category: article.category, title: article.title })
          .where(eq(worldArticleTable.id, article.id));
      }
    }
  }
}
