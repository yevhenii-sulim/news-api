import { Inject, Injectable } from '@nestjs/common';

import OpenAI from 'openai';

import { buildCategoryPrompt, parseAiCategory } from '~/ai/ai-category';
import {
  AiEnrichmentResult,
  buildWorldEnrichmentPrompt,
  parseAiEnrichment,
} from '~/ai/ai-language_category';
import { OPENAI } from '~/ai/openai.provider';
import { AiCategory } from '~/types';

@Injectable()
export class AiService {
  constructor(@Inject(OPENAI) private readonly openai: OpenAI) {}

  async classifyArticle(title: string, description: string): Promise<AiCategory> {
    const response = await this.openai.responses.create({
      model: 'gpt-5-nano',
      input: [
        {
          role: 'user',
          content: [{ type: 'input_text', text: buildCategoryPrompt(title, description) }],
        },
      ],
    });

    return parseAiCategory(response.output_text);
  }

  async enrichWorldArticle(title: string, description: string): Promise<AiEnrichmentResult> {
    const response = await this.openai.responses.create({
      model: 'gpt-5-nano',
      input: [
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: buildWorldEnrichmentPrompt(title, description),
            },
          ],
        },
      ],
    });

    return parseAiEnrichment(response.output_text);
  }
}
