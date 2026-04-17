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
exports.ApiModule = void 0;
const common_1 = require('@nestjs/common');
const core_module_1 = require('./core.module');
const health_module_1 = require('./health/health.module');
const rates_module_1 = require('./rates/rates.module');
const ukr_news_module_1 = require('./ukr_news/ukr_news.module');
const world_news_module_1 = require('./world_news/world_news.module');
let ApiModule = class ApiModule {};
exports.ApiModule = ApiModule;
exports.ApiModule = ApiModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [
        core_module_1.CoreModule,
        health_module_1.HealthModule,
        ukr_news_module_1.UkrNewsModule,
        world_news_module_1.WorldNewsModule,
        rates_module_1.RatesModule,
      ],
    }),
  ],
  ApiModule
);
//# sourceMappingURL=api.module.js.map
