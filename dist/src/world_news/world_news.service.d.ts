import { GetNewsService } from '~/helpers/get_news.service';
import { NewsAiEnrichmentService } from '~/helpers/news_ai_enrichment.service';
import { NewsInsertService } from '~/helpers/news_insert.service';
import { GetNewsI } from '~/types';
import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';
export declare class WorldNewsService {
  private readonly enrichment;
  private readonly newsInsertService;
  private readonly getNewsService;
  constructor(
    enrichment: NewsAiEnrichmentService,
    newsInsertService: NewsInsertService,
    getNewsService: GetNewsService
  );
  private parser;
  getWorldNews({ query, category, page }: GetNewsI): Promise<WorldNewsTotalResI>;
  getDataApiWorldNews(url: string): Promise<void>;
  fetchAllCategories(): Promise<void>;
}
