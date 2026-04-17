import { Module } from '@nestjs/common';

import { NewsCleanupModule } from '~/cron/cleanup/news_cleanup.module';
import { UkrNewsCleanupService } from '~/cron/ukr_news_jobs/ukr_news_cleanup.service';
import { UkrNewsModule } from '~/ukr_news/ukr_news.module';

import { UkrNewsSaveService } from './ukr_news_save.service';

@Module({
  imports: [UkrNewsModule, NewsCleanupModule],
  providers: [UkrNewsSaveService, UkrNewsCleanupService],
  exports: [UkrNewsSaveService, UkrNewsCleanupService],
})
export class UkrNewsCronModule {}
