import { UkrNewsService } from '~/ukr_news/ukr_news.service';
export declare class UkrNewsSaveService {
  private readonly ukrNewsService;
  constructor(ukrNewsService: UkrNewsService);
  enqueueUkrNews(): Promise<void>;
}
