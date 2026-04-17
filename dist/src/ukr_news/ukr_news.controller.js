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
var __param =
  (this && this.__param) ||
  function (paramIndex, decorator) {
    return function (target, key) {
      decorator(target, key, paramIndex);
    };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.UkrNewsController = void 0;
const openapi = require('@nestjs/swagger');
const common_1 = require('@nestjs/common');
const ukr_news_service_1 = require('./ukr_news.service');
let UkrNewsController = class UkrNewsController {
  ukrNewsService;
  constructor(ukrNewsService) {
    this.ukrNewsService = ukrNewsService;
  }
  async getUANews(query, category, page) {
    return this.ukrNewsService.getUkrNews({ query, category, page });
  }
  ping() {
    return { ok: true };
  }
};
exports.UkrNewsController = UkrNewsController;
__decorate(
  [
    (0, common_1.Get)(':category/:page'),
    openapi.ApiResponse({
      status: 200,
      type: require('./dto/create-ukr_new.dto').UkrNewsTotalResI,
    }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Param)('category')),
    __param(2, (0, common_1.Param)('page')),
    __metadata('design:type', Function),
    __metadata('design:paramtypes', [Object, String, String]),
    __metadata('design:returntype', Promise),
  ],
  UkrNewsController.prototype,
  'getUANews',
  null
);
__decorate(
  [
    (0, common_1.Get)('ping'),
    openapi.ApiResponse({ status: 200 }),
    __metadata('design:type', Function),
    __metadata('design:paramtypes', []),
    __metadata('design:returntype', void 0),
  ],
  UkrNewsController.prototype,
  'ping',
  null
);
exports.UkrNewsController = UkrNewsController = __decorate(
  [
    (0, common_1.Controller)('ua'),
    __metadata('design:paramtypes', [ukr_news_service_1.UkrNewsService]),
  ],
  UkrNewsController
);
//# sourceMappingURL=ukr_news.controller.js.map
