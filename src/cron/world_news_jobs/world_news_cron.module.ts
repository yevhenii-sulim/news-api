import { Module } from '@nestjs/common';

import { NewsCleanupModule } from '~/cron/cleanup/news_cleanup.module';
import { WorldNewsCleanupService } from '~/cron/world_news_jobs/world_news_cleanup.service';
import { WorldNewsModule } from '~/world_news/world_news.module';

import { WorldNewsSaveService } from './world_news_save.service';

@Module({
  imports: [WorldNewsModule, NewsCleanupModule],
  providers: [WorldNewsSaveService, WorldNewsCleanupService],
  exports: [WorldNewsSaveService, WorldNewsCleanupService],
})
export class WorldNewsCronModule {}
