import { Injectable } from '@nestjs/common';

import { WorldNewsService } from '~/world_news/world_news.service';

@Injectable()
export class WorldNewsSaveService {
  constructor(private readonly worldNewsService: WorldNewsService) {}

  async enqueueWorldNews() {
    await this.worldNewsService.fetchAllCategories();
  }
}
