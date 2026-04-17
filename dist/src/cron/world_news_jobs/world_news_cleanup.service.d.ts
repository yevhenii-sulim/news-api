import { NewsCleanupService } from '~/cron/cleanup/news_cleanup.service';
export declare class WorldNewsCleanupService {
  private readonly newsCleanupService;
  constructor(newsCleanupService: NewsCleanupService);
  enqueueCleanupOldNews(): Promise<void>;
}
