import 'dotenv/config';

import { NestFactory } from '@nestjs/core';

import { CronModule } from '~/cron/cron.module';
import { RatesCronUpdateService } from '~/cron/rates/rates_update.service';
import { UkrNewsCleanupService } from '~/cron/ukr_news_jobs/ukr_news_cleanup.service';
import { UkrNewsSaveService } from '~/cron/ukr_news_jobs/ukr_news_save.service';
import { WorldNewsCleanupService } from '~/cron/world_news_jobs/world_news_cleanup.service';
import { WorldNewsSaveService } from '~/cron/world_news_jobs/world_news_save.service';

type Cmd = 'ukr:enqueue' | 'world:enqueue' | 'ukr:cleanup' | 'world:cleanup';

async function bootstrap() {
  const cmd = (process.argv[2] ?? '') as Cmd;
  if (!cmd) {
    process.exit(1);
  }
  const app = await NestFactory.createApplicationContext(CronModule);

  try {
    const command = process.argv[2];

    if (command === 'ukr:enqueue') {
      await app.get(UkrNewsSaveService).enqueueUkrNews();
    } else if (command === 'world:enqueue') {
      await app.get(WorldNewsSaveService).enqueueWorldNews();
    } else if (command === 'ukr:cleanup') {
      await app.get(UkrNewsCleanupService).enqueueCleanupOldNews();
    } else if (command === 'world:cleanup') {
      await app.get(WorldNewsCleanupService).enqueueCleanupOldNews();
    } else if (command === 'rates') {
      await app.get(RatesCronUpdateService).updateRates();
    } else {
      throw new Error(`Unknown cron command: ${command}`);
    }
  } finally {
    await app.close();
  }
}

void bootstrap();
