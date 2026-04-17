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
exports.UkrNewsModule = void 0;
const common_1 = require('@nestjs/common');
const news_helper_module_1 = require('../helpers/news_helper.module');
const ukr_news_controller_1 = require('./ukr_news.controller');
const ukr_news_service_1 = require('./ukr_news.service');
let UkrNewsModule = class UkrNewsModule {};
exports.UkrNewsModule = UkrNewsModule;
exports.UkrNewsModule = UkrNewsModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [news_helper_module_1.NewsHelperModule],
      controllers: [ukr_news_controller_1.UkrNewsController],
      providers: [ukr_news_service_1.UkrNewsService],
      exports: [ukr_news_service_1.UkrNewsService],
    }),
  ],
  UkrNewsModule
);
//# sourceMappingURL=ukr_news.module.js.map
