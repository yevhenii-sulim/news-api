import { Module } from '@nestjs/common';

import { NewsHelperModule } from '~/helpers/news_helper.module';

import { UkrNewsController } from './ukr_news.controller';
import { UkrNewsService } from './ukr_news.service';

@Module({
  imports: [NewsHelperModule],
  controllers: [UkrNewsController],
  providers: [UkrNewsService],
  exports: [UkrNewsService],
})
export class UkrNewsModule {}
