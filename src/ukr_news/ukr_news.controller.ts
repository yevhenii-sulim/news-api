import { Controller, Get, Param, Query } from '@nestjs/common';

import { UkrNewsTotalResI } from '~/ukr_news/dto/create-ukr_new.dto';

import { UkrNewsService } from './ukr_news.service';

@Controller('ua')
export class UkrNewsController {
  constructor(private readonly ukrNewsService: UkrNewsService) {}
  @Get(':category/:page')
  async getUANews(
    @Query() query: { [key: string]: string },
    @Param('category') category: string,
    @Param('page') page: string
  ): Promise<UkrNewsTotalResI> {
    return this.ukrNewsService.getUkrNews({ query, category, page });
  }

  @Get('ping')
  ping() {
    return { ok: true };
  }
}
