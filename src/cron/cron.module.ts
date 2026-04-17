import { Module } from '@nestjs/common';

import { CoreModule } from '~/core.module';
import { NewsCleanupModule } from '~/cron/cleanup/news_cleanup.module';
import { RatesCronModule } from '~/cron/rates/rates_update.module';
import { UkrNewsCronModule } from '~/cron/ukr_news_jobs/ukr_news_cron.module';
import { WorldNewsCronModule } from '~/cron/world_news_jobs/world_news_cron.module';
import { UkrNewsModule } from '~/ukr_news/ukr_news.module';
import { WorldNewsModule } from '~/world_news/world_news.module';

@Module({
  imports: [
    CoreModule,
    NewsCleanupModule,
    WorldNewsCronModule,
    UkrNewsCronModule,
    RatesCronModule,
    UkrNewsModule,
    WorldNewsModule,
  ],
})
export class CronModule {}
