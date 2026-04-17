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
exports.GetNewsService = void 0;
const common_1 = require('@nestjs/common');
const drizzle_orm_1 = require('drizzle-orm');
const schema_1 = require('../db/schema');
const drizzle_service_1 = require('../drizzle/drizzle.service');
let GetNewsService = class GetNewsService {
  drizzle;
  constructor(drizzle) {
    this.drizzle = drizzle;
  }
  async getUkrArticles(where, limit, offset, isMainPage) {
    if (isMainPage) {
      const data = await this.drizzle.db
        .select({
          id: schema_1.ukrArticleTable.id,
          link: schema_1.ukrArticleTable.link,
          title: schema_1.ukrArticleTable.title,
          pub_date: schema_1.ukrArticleTable.pub_date,
          category: schema_1.ukrArticleTable.category,
          source_name: schema_1.ukrArticleTable.source_name,
          source_icon: schema_1.ukrArticleTable.source_icon,
          source_url: schema_1.ukrArticleTable.source_url,
        })
        .from(schema_1.ukrArticleTable)
        .where(where)
        .orderBy((0, drizzle_orm_1.desc)(schema_1.ukrArticleTable.pub_date))
        .limit(limit)
        .offset(offset);
      return {
        total: 0,
        data,
      };
    }
    const result = await this.drizzle.db
      .select({
        id: schema_1.ukrArticleTable.id,
        link: schema_1.ukrArticleTable.link,
        title: schema_1.ukrArticleTable.title,
        pub_date: schema_1.ukrArticleTable.pub_date,
        category: schema_1.ukrArticleTable.category,
        source_name: schema_1.ukrArticleTable.source_name,
        source_icon: schema_1.ukrArticleTable.source_icon,
        source_url: schema_1.ukrArticleTable.source_url,
        total: (0, drizzle_orm_1.sql)`COUNT(*) OVER()`,
      })
      .from(schema_1.ukrArticleTable)
      .where(where)
      .orderBy((0, drizzle_orm_1.desc)(schema_1.ukrArticleTable.pub_date))
      .limit(limit)
      .offset(offset);
    const total = Number(result[0]?.total ?? 0);
    const data = result.map(({ total, ...article }) => {
      void total;
      return article;
    });
    return {
      total,
      data,
    };
  }
  async getWorldArticles(where, limit, offset, isMainPage) {
    if (isMainPage) {
      const data = await this.drizzle.db
        .select({
          id: schema_1.worldArticleTable.id,
          link: schema_1.worldArticleTable.link,
          title: schema_1.worldArticleTable.title,
          pub_date: schema_1.worldArticleTable.pub_date,
          category: schema_1.worldArticleTable.category,
          source_name: schema_1.worldArticleTable.source_name,
        })
        .from(schema_1.worldArticleTable)
        .where(where)
        .orderBy((0, drizzle_orm_1.desc)(schema_1.worldArticleTable.pub_date))
        .limit(limit)
        .offset(offset);
      return {
        total: 0,
        data,
      };
    }
    const result = await this.drizzle.db
      .select({
        id: schema_1.worldArticleTable.id,
        link: schema_1.worldArticleTable.link,
        title: schema_1.worldArticleTable.title,
        pub_date: schema_1.worldArticleTable.pub_date,
        category: schema_1.worldArticleTable.category,
        source_name: schema_1.worldArticleTable.source_name,
        total: (0, drizzle_orm_1.sql)`COUNT(*) OVER()`,
      })
      .from(schema_1.worldArticleTable)
      .where(where)
      .orderBy((0, drizzle_orm_1.desc)(schema_1.worldArticleTable.pub_date))
      .limit(limit)
      .offset(offset);
    const total = Number(result[0]?.total ?? 0);
    const data = result.map(({ total, ...article }) => {
      void total;
      return article;
    });
    return {
      total,
      data,
    };
  }
};
exports.GetNewsService = GetNewsService;
exports.GetNewsService = GetNewsService = __decorate(
  [(0, common_1.Injectable)(), __metadata('design:paramtypes', [drizzle_service_1.DrizzleService])],
  GetNewsService
);
//# sourceMappingURL=get_news.service.js.map
