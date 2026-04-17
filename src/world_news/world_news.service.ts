import { HttpException, Injectable } from '@nestjs/common';

import { and, eq, SQL, sql } from 'drizzle-orm';
import Parser from 'rss-parser';

import { sourcesWorld } from '~/constants/category';
import { WorldArticleInsert, worldArticleTable } from '~/db/schema';
import { GetNewsService } from '~/helpers/get_news.service';
import { NewsAiEnrichmentService } from '~/helpers/news_ai_enrichment.service';
import { NewsInsertService } from '~/helpers/news_insert.service';
import { normalizeApiArticle } from '~/helpers/normalize';
import { GetNewsI } from '~/types';
import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';

@Injectable()
export class WorldNewsService {
  constructor(
    private readonly enrichment: NewsAiEnrichmentService,
    private readonly newsInsertService: NewsInsertService,
    private readonly getNewsService: GetNewsService
  ) {}

  private parser = new Parser({
    timeout: 10000,
  });

  async getWorldNews({ query, category, page }: GetNewsI): Promise<WorldNewsTotalResI> {
    let limit = Number(query.limit ?? 10);
    if (!Number.isFinite(limit) || limit <= 0) limit = 10;
    if (limit >= 10) limit = 10;
    const isMainPage = query.page ? true : false;

    const search = query.search?.trim();
    const pageNum = Math.max(1, Number(page) || 1);
    const offset = (pageNum - 1) * limit;

    const where: SQL<unknown> = !search
      ? eq(worldArticleTable.category, category)
      : and(
          eq(worldArticleTable.category, category),
          sql`${worldArticleTable.search_vector} @@ websearch_to_tsquery('simple', ${search})`
        )!;

    try {
      const result = await this.getNewsService.getWorldArticles(where, limit, offset, isMainPage);
      return result;
    } catch (error) {
      console.error('Database query error:', error);

      if (error instanceof Error) {
        throw new Error(`Database query failed: ${error.message}`);
      }
      throw new Error('Database query failed');
    }
  }

  async getDataApiWorldNews(url: string): Promise<void> {
    try {
      const feed = await this.parser.parseURL(url);

      const result: WorldArticleInsert[] = [];

      for (const article of feed.items) {
        const normalized = normalizeApiArticle(article);
        if (normalized) result.push(normalized);
      }

      if (result.length === 0) return;
      const inserted = await this.newsInsertService.insertWorldArticles(result);
      await this.enrichment.enrichWorldArticles(inserted);

      return;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw error;
    }
  }

  async fetchAllCategories() {
    for (const url of sourcesWorld) {
      await this.getDataApiWorldNews(url);
      console.log(url);
    }
  }
}
