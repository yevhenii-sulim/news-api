'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
require('dotenv/config');
const core_1 = require('@nestjs/core');
const cron_module_1 = require('./cron/cron.module');
const rates_update_service_1 = require('./cron/rates/rates_update.service');
const ukr_news_cleanup_service_1 = require('./cron/ukr_news_jobs/ukr_news_cleanup.service');
const ukr_news_save_service_1 = require('./cron/ukr_news_jobs/ukr_news_save.service');
const world_news_cleanup_service_1 = require('./cron/world_news_jobs/world_news_cleanup.service');
const world_news_save_service_1 = require('./cron/world_news_jobs/world_news_save.service');
async function bootstrap() {
  const cmd = process.argv[2] ?? '';
  if (!cmd) {
    process.exit(1);
  }
  const app = await core_1.NestFactory.createApplicationContext(cron_module_1.CronModule);
  try {
    const command = process.argv[2];
    if (command === 'ukr:enqueue') {
      await app.get(ukr_news_save_service_1.UkrNewsSaveService).enqueueUkrNews();
    } else if (command === 'world:enqueue') {
      await app.get(world_news_save_service_1.WorldNewsSaveService).enqueueWorldNews();
    } else if (command === 'ukr:cleanup') {
      await app.get(ukr_news_cleanup_service_1.UkrNewsCleanupService).enqueueCleanupOldNews();
    } else if (command === 'world:cleanup') {
      await app.get(world_news_cleanup_service_1.WorldNewsCleanupService).enqueueCleanupOldNews();
    } else if (command === 'rates') {
      await app.get(rates_update_service_1.RatesCronUpdateService).updateRates();
    } else {
      throw new Error(`Unknown cron command: ${command}`);
    }
  } finally {
    await app.close();
  }
}
void bootstrap();
//# sourceMappingURL=cron.js.map
