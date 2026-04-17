import { AiCategory } from '~/types';
export declare const AI_CATEGORIES: readonly AiCategory[];
export type AiEnrichmentResult = {
  category: AiCategory;
  title: string;
};
export declare function buildWorldEnrichmentPrompt(title: string, description: string): string;
export declare function parseAiEnrichment(text: string | undefined | null): AiEnrichmentResult;
