import { GetNewsService } from '~/helpers/get_news.service';
import { NewsAiEnrichmentService } from '~/helpers/news_ai_enrichment.service';
import { NewsInsertService } from '~/helpers/news_insert.service';
import { GetNewsI } from '~/types';
import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';
export declare class UkrNewsService {
  private readonly enrichment;
  private readonly newsInsertService;
  private readonly getNewsService;
  constructor(
    enrichment: NewsAiEnrichmentService,
    newsInsertService: NewsInsertService,
    getNewsService: GetNewsService
  );
  private parser;
  getUkrNews({ query, category, page }: GetNewsI): Promise<UkrNewsTotalResI>;
  getDataApiNews(url: string): Promise<void>;
  fetchAllUrl(): Promise<void>;
}
