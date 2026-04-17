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
exports.NewsCleanupService = void 0;
const common_1 = require('@nestjs/common');
const drizzle_orm_1 = require('drizzle-orm');
const schema_1 = require('../../db/schema');
const drizzle_service_1 = require('../../drizzle/drizzle.service');
let NewsCleanupService = class NewsCleanupService {
  drizzle;
  constructor(drizzle) {
    this.drizzle = drizzle;
  }
  async process(scope) {
    if (scope === 'ukr') {
      await this.drizzle.db
        .delete(schema_1.ukrArticleTable)
        .where(
          (0, drizzle_orm_1.lt)(
            schema_1.ukrArticleTable.pub_date,
            (0, drizzle_orm_1.sql)`now() - interval '14 days'`
          )
        );
      return;
    }
    await this.drizzle.db
      .delete(schema_1.worldArticleTable)
      .where(
        (0, drizzle_orm_1.lt)(
          schema_1.worldArticleTable.pub_date,
          (0, drizzle_orm_1.sql)`NOW() - INTERVAL '14 days'`
        )
      );
  }
};
exports.NewsCleanupService = NewsCleanupService;
exports.NewsCleanupService = NewsCleanupService = __decorate(
  [(0, common_1.Injectable)(), __metadata('design:paramtypes', [drizzle_service_1.DrizzleService])],
  NewsCleanupService
);
//# sourceMappingURL=news_cleanup.service.js.map
