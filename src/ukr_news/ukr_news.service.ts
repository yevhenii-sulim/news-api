import { Injectable } from '@nestjs/common';

import { and, eq, SQL, sql } from 'drizzle-orm';
import Parser from 'rss-parser';

import { sources } from '~/constants/category';
import { UkrArticleInsert, ukrArticleTable } from '~/db/schema';
import { GetNewsService } from '~/helpers/get_news.service';
import { NewsAiEnrichmentService } from '~/helpers/news_ai_enrichment.service';
import { NewsInsertService } from '~/helpers/news_insert.service';
import { normalizeUkrRssItem } from '~/helpers/normalize';
import { GetNewsI } from '~/types';
import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';

@Injectable()
export class UkrNewsService {
  constructor(
    private readonly enrichment: NewsAiEnrichmentService,
    private readonly newsInsertService: NewsInsertService,
    private readonly getNewsService: GetNewsService
  ) {}

  private parser = new Parser({
    timeout: 10000,
  });

  async getUkrNews({ query, category, page }: GetNewsI): Promise<UkrNewsTotalResI> {
    let limit = Number(query.limit ?? 10);
    if (!Number.isFinite(limit) || limit <= 0) limit = 10;
    if (limit >= 10) limit = 10;

    const search = query.search?.trim();
    const pageNum = Math.max(1, Number(page) || 1);
    const offset = (pageNum - 1) * limit;
    const isMainPage = query.page ? true : false;

    const where: SQL<unknown> = !search
      ? eq(ukrArticleTable.category, category)
      : and(
          eq(ukrArticleTable.category, category),
          sql`${ukrArticleTable.search_vector} @@ websearch_to_tsquery('simple', ${search})`
        )!;

    try {
      const result = await this.getNewsService.getUkrArticles(where, limit, offset, isMainPage);
      return result;
    } catch (error) {
      console.error('Database query error:', error);

      if (error instanceof Error) {
        throw new Error(`Database query failed: ${error.message}`);
      }

      throw new Error('Database query failed');
    }
  }

  async getDataApiNews(url: string): Promise<void> {
    const feed = await this.parser.parseURL(url);

    const result: UkrArticleInsert[] = [];

    for (const item of feed.items) {
      const normalized = normalizeUkrRssItem(item, feed);
      if (normalized) result.push(normalized);
    }

    if (result.length === 0) return;
    try {
      const inserted = await this.newsInsertService.insertUkrArticles(result);
      await this.enrichment.enrichUkrArticles(inserted);
    } catch (error) {
      console.error('INSERT UKR ERROR message:', error?.message);
      console.error('INSERT UKR ERROR cause:', error?.cause);
      console.error('INSERT UKR ERROR full:', error);
      throw error;
    }

    return;
  }

  async fetchAllUrl() {
    for (const url of sources) {
      await this.getDataApiNews(url);
      console.log(url);
    }
  }
}
