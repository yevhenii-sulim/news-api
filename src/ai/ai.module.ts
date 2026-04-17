import { Module } from '@nestjs/common';

import { AiService } from '~/ai/ai.service';
import { openaiProvider } from '~/ai/openai.provider';

@Module({
  providers: [openaiProvider, AiService],
  exports: [AiService],
})
export class AiModule {}
