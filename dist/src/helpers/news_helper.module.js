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
Object.defineProperty(exports, '__esModule', { value: true });
exports.NewsHelperModule = void 0;
const common_1 = require('@nestjs/common');
const ai_module_1 = require('../ai/ai.module');
const drizzle_module_1 = require('../drizzle/drizzle.module');
const get_news_service_1 = require('./get_news.service');
const news_ai_enrichment_service_1 = require('./news_ai_enrichment.service');
const news_insert_service_1 = require('./news_insert.service');
let NewsHelperModule = class NewsHelperModule {};
exports.NewsHelperModule = NewsHelperModule;
exports.NewsHelperModule = NewsHelperModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [drizzle_module_1.DrizzleModule, ai_module_1.AiModule],
      providers: [
        get_news_service_1.GetNewsService,
        news_ai_enrichment_service_1.NewsAiEnrichmentService,
        news_insert_service_1.NewsInsertService,
      ],
      exports: [
        get_news_service_1.GetNewsService,
        news_ai_enrichment_service_1.NewsAiEnrichmentService,
        news_insert_service_1.NewsInsertService,
      ],
    }),
  ],
  NewsHelperModule
);
//# sourceMappingURL=news_helper.module.js.map
