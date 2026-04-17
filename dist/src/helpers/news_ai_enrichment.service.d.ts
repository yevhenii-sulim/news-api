import { AiService } from '~/ai/ai.service';
import { DrizzleService } from '~/drizzle/drizzle.service';
export declare class NewsAiEnrichmentService {
  private readonly drizzle;
  private readonly ai;
  constructor(drizzle: DrizzleService, ai: AiService);
  enrichUkrArticles(
    inserted: Array<{
      id: string;
      title: string;
      description: string;
    }>
  ): Promise<void>;
  enrichWorldArticles(
    inserted: Array<{
      id: string;
      title: string;
      description: string;
      category: string;
    }>
  ): Promise<void>;
}
