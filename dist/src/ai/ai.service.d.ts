import OpenAI from 'openai';
import { AiEnrichmentResult } from '~/ai/ai-language_category';
import { AiCategory } from '~/types';
export declare class AiService {
  private readonly openai;
  constructor(openai: OpenAI);
  classifyArticle(title: string, description: string): Promise<AiCategory>;
  enrichWorldArticle(title: string, description: string): Promise<AiEnrichmentResult>;
}
