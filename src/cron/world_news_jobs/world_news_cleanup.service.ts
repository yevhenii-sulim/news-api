import { Injectable } from '@nestjs/common';

import { NewsCleanupService } from '~/cron/cleanup/news_cleanup.service';

@Injectable()
export class WorldNewsCleanupService {
  constructor(private readonly newsCleanupService: NewsCleanupService) {}

  async enqueueCleanupOldNews() {
    await this.newsCleanupService.process('world');
  }
}
