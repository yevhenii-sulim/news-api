import { Controller, Get, Param, Query } from '@nestjs/common';

import { WorldNewsTotalResI } from '~/world_news/dto/create-world_new.dto';

import { WorldNewsService } from './world_news.service';

@Controller('world')
export class WorldNewsController {
  constructor(private readonly worldNewsService: WorldNewsService) {}
  @Get(':category/:page')
  async getWorldNews(
    @Query() query: { [key: string]: string },
    @Param('category') category: string,
    @Param('page') page: string
  ): Promise<WorldNewsTotalResI> {
    return this.worldNewsService.getWorldNews({ query, category, page });
  }
}
