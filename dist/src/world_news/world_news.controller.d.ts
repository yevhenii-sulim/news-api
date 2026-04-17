import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';
import { WorldNewsService } from './world_news.service';
export declare class WorldNewsController {
  private readonly worldNewsService;
  constructor(worldNewsService: WorldNewsService);
  getWorldNews(
    query: {
      [key: string]: string;
    },
    category: string,
    page: string
  ): Promise<WorldNewsTotalResI>;
}
