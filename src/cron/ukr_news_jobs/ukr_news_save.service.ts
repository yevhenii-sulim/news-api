import { Injectable } from '@nestjs/common';

import { UkrNewsService } from '~/ukr_news/ukr_news.service';

@Injectable()
export class UkrNewsSaveService {
  constructor(private readonly ukrNewsService: UkrNewsService) {}

  async enqueueUkrNews() {
    await this.ukrNewsService.fetchAllUrl();
  }
}
