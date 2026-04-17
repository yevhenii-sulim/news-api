import { WorldNewsService } from '~/world_news/world_news.service';
export declare class WorldNewsSaveService {
  private readonly worldNewsService;
  constructor(worldNewsService: WorldNewsService);
  enqueueWorldNews(): Promise<void>;
}
