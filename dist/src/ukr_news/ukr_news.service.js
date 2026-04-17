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
exports.UkrNewsService = void 0;
const common_1 = require('@nestjs/common');
const drizzle_orm_1 = require('drizzle-orm');
const rss_parser_1 = __importDefault(require('rss-parser'));
const category_1 = require('../constants/category');
const schema_1 = require('../db/schema');
const get_news_service_1 = require('../helpers/get_news.service');
const news_ai_enrichment_service_1 = require('../helpers/news_ai_enrichment.service');
const news_insert_service_1 = require('../helpers/news_insert.service');
const normalize_1 = require('../helpers/normalize');
let UkrNewsService = class UkrNewsService {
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
  async getUkrNews({ query, category, page }) {
    let limit = Number(query.limit ?? 10);
    if (!Number.isFinite(limit) || limit <= 0) limit = 10;
    if (limit >= 10) limit = 10;
    const search = query.search?.trim();
    const pageNum = Math.max(1, Number(page) || 1);
    const offset = (pageNum - 1) * limit;
    const isMainPage = query.page ? true : false;
    const where = !search
      ? (0, drizzle_orm_1.eq)(schema_1.ukrArticleTable.category, category)
      : (0, drizzle_orm_1.and)(
          (0, drizzle_orm_1.eq)(schema_1.ukrArticleTable.category, category),
          (0,
          drizzle_orm_1.sql)`${schema_1.ukrArticleTable.search_vector} @@ websearch_to_tsquery('simple', ${search})`
        );
    try {
      const result = await this.getNewsService.getUkrArticles(where, limit, offset, isMainPage);
      return result;
    } catch (error) {
      console.error('Database query error:', error);
      if (error instanceof Error) {
        throw new Error(`Database query failed: ${error.message}`);
      }
      throw new Error('Database query failed');
    }
  }
  async getDataApiNews(url) {
    const feed = await this.parser.parseURL(url);
    const result = [];
    for (const item of feed.items) {
      const normalized = (0, normalize_1.normalizeUkrRssItem)(item, feed);
      if (normalized) result.push(normalized);
    }
    if (result.length === 0) return;
    try {
      const inserted = await this.newsInsertService.insertUkrArticles(result);
      await this.enrichment.enrichUkrArticles(inserted);
    } catch (error) {
      console.error('INSERT UKR ERROR message:', error?.message);
      console.error('INSERT UKR ERROR cause:', error?.cause);
      console.error('INSERT UKR ERROR full:', error);
      throw error;
    }
    return;
  }
  async fetchAllUrl() {
    for (const url of category_1.sources) {
      await this.getDataApiNews(url);
      console.log(url);
    }
  }
};
exports.UkrNewsService = UkrNewsService;
exports.UkrNewsService = UkrNewsService = __decorate(
  [
    (0, common_1.Injectable)(),
    __metadata('design:paramtypes', [
      news_ai_enrichment_service_1.NewsAiEnrichmentService,
      news_insert_service_1.NewsInsertService,
      get_news_service_1.GetNewsService,
    ]),
  ],
  UkrNewsService
);
//# sourceMappingURL=ukr_news.service.js.map
