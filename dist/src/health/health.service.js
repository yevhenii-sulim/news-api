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
exports.HealthService = void 0;
const common_1 = require('@nestjs/common');
const drizzle_orm_1 = require('drizzle-orm');
const drizzle_service_1 = require('../drizzle/drizzle.service');
let HealthService = class HealthService {
  drizzle;
  constructor(drizzle) {
    this.drizzle = drizzle;
  }
  live() {
    return {
      ok: true,
      service: 'news-api',
      timestamp: new Date().toISOString(),
    };
  }
  async ready() {
    const status = {
      ok: true,
      db: false,
      timestamp: new Date().toISOString(),
    };
    try {
      await this.drizzle.db.execute((0, drizzle_orm_1.sql)`SELECT 1`);
      status.db = true;
    } catch {
      status.ok = false;
    }
    return status;
  }
};
exports.HealthService = HealthService;
exports.HealthService = HealthService = __decorate(
  [(0, common_1.Injectable)(), __metadata('design:paramtypes', [drizzle_service_1.DrizzleService])],
  HealthService
);
//# sourceMappingURL=health.service.js.map
