import { Item } from 'rss-parser';
import { UkrArticleInsert, WorldArticleInsert } from '~/db/schema';
import { ApiWorldNewsArticle } from '~/world_news/dto/create-world_new.dto';
export declare function makeExternalIdFromLink(link: string): string;
export declare function normalizeApiArticle(raw: ApiWorldNewsArticle): WorldArticleInsert | null;
export declare function normalizeUkrRssItem(
  raw: Item,
  feed: {
    title?: string;
    link?: string;
    image?: {
      url?: string;
    };
  }
): UkrArticleInsert | null;
