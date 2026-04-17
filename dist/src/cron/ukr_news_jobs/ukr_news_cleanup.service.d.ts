import { NewsCleanupService } from '~/cron/cleanup/news_cleanup.service';
export declare class UkrNewsCleanupService {
  private readonly newsCleanupService;
  constructor(newsCleanupService: NewsCleanupService);
  enqueueCleanupOldNews(): Promise<void>;
}
