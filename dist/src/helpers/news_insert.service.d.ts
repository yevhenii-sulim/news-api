import { UkrArticleInsert, WorldArticleInsert } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';
import { UkrNewsReturningType, WorldNewsReturningType } from '~/types';
export declare class NewsInsertService {
  private readonly drizzle;
  constructor(drizzle: DrizzleService);
  insertUkrArticles(result: UkrArticleInsert[]): Promise<UkrNewsReturningType[]>;
  insertWorldArticles(result: WorldArticleInsert[]): Promise<WorldNewsReturningType[]>;
}
