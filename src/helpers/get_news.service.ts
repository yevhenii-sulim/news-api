import { Injectable } from '@nestjs/common';

import { desc, SQL, sql } from 'drizzle-orm';

import { ukrArticleTable, worldArticleTable } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';
import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';
import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';

@Injectable()
export class GetNewsService {
  constructor(private readonly drizzle: DrizzleService) {}

  async getUkrArticles(
    where: SQL<unknown>,
    limit: number,
    offset: number,
    isMainPage?: boolean
  ): Promise<UkrNewsTotalResI> {
    if (isMainPage) {
      const data = await this.drizzle.db
        .select({
          id: ukrArticleTable.id,
          link: ukrArticleTable.link,
          title: ukrArticleTable.title,
          pub_date: ukrArticleTable.pub_date,
          category: ukrArticleTable.category,
          source_name: ukrArticleTable.source_name,
          source_icon: ukrArticleTable.source_icon,
          source_url: ukrArticleTable.source_url,
        })
        .from(ukrArticleTable)
        .where(where)
        .orderBy(desc(ukrArticleTable.pub_date))
        .limit(limit)
        .offset(offset);

      return {
        total: 0,
        data,
      };
    }

    const result = await this.drizzle.db
      .select({
        id: ukrArticleTable.id,
        link: ukrArticleTable.link,
        title: ukrArticleTable.title,
        pub_date: ukrArticleTable.pub_date,
        category: ukrArticleTable.category,
        source_name: ukrArticleTable.source_name,
        source_icon: ukrArticleTable.source_icon,
        source_url: ukrArticleTable.source_url,
        total: sql<number>`COUNT(*) OVER()`,
      })
      .from(ukrArticleTable)
      .where(where)
      .orderBy(desc(ukrArticleTable.pub_date))
      .limit(limit)
      .offset(offset);

    const total = Number(result[0]?.total ?? 0);

    const data = result.map(({ total, ...article }) => {
      void total;
      return article;
    });

    return {
      total,
      data,
    };
  }

  async getWorldArticles(
    where: SQL<unknown>,
    limit: number,
    offset: number,
    isMainPage?: boolean
  ): Promise<WorldNewsTotalResI> {
    if (isMainPage) {
      const data = await this.drizzle.db
        .select({
          id: worldArticleTable.id,
          link: worldArticleTable.link,
          title: worldArticleTable.title,
          pub_date: worldArticleTable.pub_date,
          category: worldArticleTable.category,
          source_name: worldArticleTable.source_name,
        })
        .from(worldArticleTable)
        .where(where)
        .orderBy(desc(worldArticleTable.pub_date))
        .limit(limit)
        .offset(offset);

      return {
        total: 0,
        data,
      };
    }
    const result = await this.drizzle.db
      .select({
        id: worldArticleTable.id,
        link: worldArticleTable.link,
        title: worldArticleTable.title,
        pub_date: worldArticleTable.pub_date,
        category: worldArticleTable.category,
        source_name: worldArticleTable.source_name,
        total: sql<number>`COUNT(*) OVER()`,
      })
      .from(worldArticleTable)
      .where(where)
      .orderBy(desc(worldArticleTable.pub_date))
      .limit(limit)
      .offset(offset);

    const total = Number(result[0]?.total ?? 0);

    const data = result.map(({ total, ...article }) => {
      void total;
      return article;
    });

    return {
      total,
      data,
    };
  }
}
