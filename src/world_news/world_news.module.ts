import { Module } from '@nestjs/common';

import { NewsHelperModule } from '~/helpers/news_helper.module';

import { WorldNewsController } from './world_news.controller';
import { WorldNewsService } from './world_news.service';

@Module({
  imports: [NewsHelperModule],
  controllers: [WorldNewsController],
  providers: [WorldNewsService],
  exports: [WorldNewsService],
})
export class WorldNewsModule {}
