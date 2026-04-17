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
exports.CronModule = void 0;
const common_1 = require('@nestjs/common');
const core_module_1 = require('../core.module');
const news_cleanup_module_1 = require('./cleanup/news_cleanup.module');
const rates_update_module_1 = require('./rates/rates_update.module');
const ukr_news_cron_module_1 = require('./ukr_news_jobs/ukr_news_cron.module');
const world_news_cron_module_1 = require('./world_news_jobs/world_news_cron.module');
const ukr_news_module_1 = require('../ukr_news/ukr_news.module');
const world_news_module_1 = require('../world_news/world_news.module');
let CronModule = class CronModule {};
exports.CronModule = CronModule;
exports.CronModule = CronModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [
        core_module_1.CoreModule,
        news_cleanup_module_1.NewsCleanupModule,
        world_news_cron_module_1.WorldNewsCronModule,
        ukr_news_cron_module_1.UkrNewsCronModule,
        rates_update_module_1.RatesCronModule,
        ukr_news_module_1.UkrNewsModule,
        world_news_module_1.WorldNewsModule,
      ],
    }),
  ],
  CronModule
);
//# sourceMappingURL=cron.module.js.map
