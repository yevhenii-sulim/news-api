import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';
import { UkrNewsService } from './ukr_news.service';
export declare class UkrNewsController {
  private readonly ukrNewsService;
  constructor(ukrNewsService: UkrNewsService);
  getUANews(
    query: {
      [key: string]: string;
    },
    category: string,
    page: string
  ): Promise<UkrNewsTotalResI>;
  ping(): {
    ok: boolean;
  };
}
