import { SQL } from 'drizzle-orm';
import { DrizzleService } from '~/drizzle/drizzle.service';
import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';
import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';
export declare class GetNewsService {
  private readonly drizzle;
  constructor(drizzle: DrizzleService);
  getUkrArticles(
    where: SQL<unknown>,
    limit: number,
    offset: number,
    isMainPage?: boolean
  ): Promise<UkrNewsTotalResI>;
  getWorldArticles(
    where: SQL<unknown>,
    limit: number,
    offset: number,
    isMainPage?: boolean
  ): Promise<WorldNewsTotalResI>;
}
