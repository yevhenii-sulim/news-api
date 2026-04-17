import { Module } from '@nestjs/common';

import { AiModule } from '~/ai/ai.module';
import { DrizzleModule } from '~/drizzle/drizzle.module';
import { GetNewsService } from '~/helpers/get_news.service';
import { NewsAiEnrichmentService } from '~/helpers/news_ai_enrichment.service';
import { NewsInsertService } from '~/helpers/news_insert.service';

@Module({
  imports: [DrizzleModule, AiModule],
  providers: [GetNewsService, NewsAiEnrichmentService, NewsInsertService],
  exports: [GetNewsService, NewsAiEnrichmentService, NewsInsertService],
})
export class NewsHelperModule {}
