import { Module } from '@nestjs/common';

import { NewsCleanupService } from '~/cron/cleanup/news_cleanup.service';
import { DrizzleModule } from '~/drizzle/drizzle.module';

@Module({
  imports: [DrizzleModule],
  providers: [NewsCleanupService],
  exports: [NewsCleanupService],
})
export class NewsCleanupModule {}
