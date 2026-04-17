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
exports.NewsInsertService = void 0;
const common_1 = require('@nestjs/common');
const schema_1 = require('../db/schema');
const drizzle_service_1 = require('../drizzle/drizzle.service');
let NewsInsertService = class NewsInsertService {
  drizzle;
  constructor(drizzle) {
    this.drizzle = drizzle;
  }
  async insertUkrArticles(result) {
    const inserted = await this.drizzle.db
      .insert(schema_1.ukrArticleTable)
      .values(result)
      .onConflictDoNothing({
        target: [
          schema_1.ukrArticleTable.link,
          schema_1.ukrArticleTable.external_id,
          schema_1.ukrArticleTable.source_url,
        ],
      })
      .returning({
        id: schema_1.ukrArticleTable.id,
        title: schema_1.ukrArticleTable.title,
        description: schema_1.ukrArticleTable.description,
      });
    return inserted;
  }
  async insertWorldArticles(result) {
    const inserted = await this.drizzle.db
      .insert(schema_1.worldArticleTable)
      .values(result)
      .onConflictDoNothing({
        target: [
          schema_1.worldArticleTable.link,
          schema_1.worldArticleTable.external_id,
          schema_1.worldArticleTable.source_name,
        ],
      })
      .returning({
        id: schema_1.worldArticleTable.id,
        title: schema_1.worldArticleTable.title,
        category: schema_1.worldArticleTable.category,
        description: schema_1.worldArticleTable.description,
      });
    return inserted;
  }
};
exports.NewsInsertService = NewsInsertService;
exports.NewsInsertService = NewsInsertService = __decorate(
  [(0, common_1.Injectable)(), __metadata('design:paramtypes', [drizzle_service_1.DrizzleService])],
  NewsInsertService
);
//# sourceMappingURL=news_insert.service.js.map
