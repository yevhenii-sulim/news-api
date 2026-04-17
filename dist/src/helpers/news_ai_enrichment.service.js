'use strict';
var __decorate =
  (this && this.__decorate) ||
  function (decorators, target, key, desc) {
    var c = arguments.length,
      r =
        c < 3
          ? target
          : desc === null
            ? (desc = Object.getOwnPropertyDescriptor(target, key))
            : desc,
      d;
    if (typeof Reflect === 'object' && typeof Reflect.decorate === 'function')
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if ((d = decorators[i]))
          r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return (c > 3 && r && Object.defineProperty(target, key, r), r);
  };
var __metadata =
  (this && this.__metadata) ||
  function (k, v) {
    if (typeof Reflect === 'object' && typeof Reflect.metadata === 'function')
      return Reflect.metadata(k, v);
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.NewsAiEnrichmentService = void 0;
const common_1 = require('@nestjs/common');
const drizzle_orm_1 = require('drizzle-orm');
const ai_service_1 = require('../ai/ai.service');
const schema_1 = require('../db/schema');
const drizzle_service_1 = require('../drizzle/drizzle.service');
let NewsAiEnrichmentService = class NewsAiEnrichmentService {
  drizzle;
  ai;
  constructor(drizzle, ai) {
    this.drizzle = drizzle;
    this.ai = ai;
  }
  async enrichUkrArticles(inserted) {
    for (const article of inserted) {
      try {
        const category = await this.ai.classifyArticle(article.title, article.description);
        await this.drizzle.db
          .update(schema_1.ukrArticleTable)
          .set({ category })
          .where((0, drizzle_orm_1.eq)(schema_1.ukrArticleTable.id, article.id));
      } catch {
        await this.drizzle.db
          .update(schema_1.ukrArticleTable)
          .set({ category: 'world' })
          .where((0, drizzle_orm_1.eq)(schema_1.ukrArticleTable.id, article.id));
      }
    }
  }
  async enrichWorldArticles(inserted) {
    for (const article of inserted) {
      try {
        const enriched = await this.ai.enrichWorldArticle(article.title, article.description);
        await this.drizzle.db
          .update(schema_1.worldArticleTable)
          .set({ category: enriched.category, title: enriched.title })
          .where((0, drizzle_orm_1.eq)(schema_1.worldArticleTable.id, article.id));
      } catch {
        await this.drizzle.db
          .update(schema_1.worldArticleTable)
          .set({ category: article.category, title: article.title })
          .where((0, drizzle_orm_1.eq)(schema_1.worldArticleTable.id, article.id));
      }
    }
  }
};
exports.NewsAiEnrichmentService = NewsAiEnrichmentService;
exports.NewsAiEnrichmentService = NewsAiEnrichmentService = __decorate(
  [
    (0, common_1.Injectable)(),
    __metadata('design:paramtypes', [drizzle_service_1.DrizzleService, ai_service_1.AiService]),
  ],
  NewsAiEnrichmentService
);
//# sourceMappingURL=news_ai_enrichment.service.js.map
