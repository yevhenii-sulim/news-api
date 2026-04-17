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
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.WorldNewsService = void 0;
const common_1 = require('@nestjs/common');
const rss_parser_1 = __importDefault(require('rss-parser'));
const drizzle_orm_1 = require('drizzle-orm');
const category_1 = require('../constants/category');
const schema_1 = require('../db/schema');
const get_news_service_1 = require('../helpers/get_news.service');
const news_ai_enrichment_service_1 = require('../helpers/news_ai_enrichment.service');
const news_insert_service_1 = require('../helpers/news_insert.service');
const normalize_1 = require('../helpers/normalize');
let WorldNewsService = class WorldNewsService {
  enrichment;
  newsInsertService;
  getNewsService;
  constructor(enrichment, newsInsertService, getNewsService) {
    this.enrichment = enrichment;
    this.newsInsertService = newsInsertService;
    this.getNewsService = getNewsService;
  }
  parser = new rss_parser_1.default({
    timeout: 10000,
  });
  async getWorldNews({ query, category, page }) {
    let limit = Number(query.limit ?? 10);
    if (!Number.isFinite(limit) || limit <= 0) limit = 10;
    if (limit >= 10) limit = 10;
    const isMainPage = query.page ? true : false;
    const search = query.search?.trim();
    const pageNum = Math.max(1, Number(page) || 1);
    const offset = (pageNum - 1) * limit;
    const where = !search
      ? (0, drizzle_orm_1.eq)(schema_1.worldArticleTable.category, category)
      : (0, drizzle_orm_1.and)(
          (0, drizzle_orm_1.eq)(schema_1.worldArticleTable.category, category),
          (0,
          drizzle_orm_1.sql)`${schema_1.worldArticleTable.search_vector} @@ websearch_to_tsquery('simple', ${search})`
        );
    try {
      const result = await this.getNewsService.getWorldArticles(where, limit, offset, isMainPage);
      return result;
    } catch (error) {
      console.error('Database query error:', error);
      if (error instanceof Error) {
        throw new Error(`Database query failed: ${error.message}`);
      }
      throw new Error('Database query failed');
    }
  }
  async getDataApiWorldNews(url) {
    try {
      const feed = await this.parser.parseURL(url);
      const result = [];
      for (const article of feed.items) {
        const normalized = (0, normalize_1.normalizeApiArticle)(article);
        if (normalized) result.push(normalized);
      }
      if (result.length === 0) return;
      const inserted = await this.newsInsertService.insertWorldArticles(result);
      await this.enrichment.enrichWorldArticles(inserted);
      return;
    } catch (error) {
      if (error instanceof common_1.HttpException) {
        throw error;
      }
      throw error;
    }
  }
  async fetchAllCategories() {
    for (const url of category_1.sourcesWorld) {
      await this.getDataApiWorldNews(url);
      console.log(url);
    }
  }
};
exports.WorldNewsService = WorldNewsService;
exports.WorldNewsService = WorldNewsService = __decorate(
  [
    (0, common_1.Injectable)(),
    __metadata('design:paramtypes', [
      news_ai_enrichment_service_1.NewsAiEnrichmentService,
      news_insert_service_1.NewsInsertService,
      get_news_service_1.GetNewsService,
    ]),
  ],
  WorldNewsService
);
//# sourceMappingURL=world_news.service.js.map
