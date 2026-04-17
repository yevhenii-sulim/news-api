import { AiCategory } from '~/types';
export declare const AI_CATEGORIES: readonly AiCategory[];
export declare function buildCategoryPrompt(title: string, description: string): string;
export declare function parseAiCategory(text: string | undefined | null): AiCategory;
