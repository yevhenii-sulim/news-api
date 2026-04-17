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
exports.RatesCronModule = void 0;
const common_1 = require('@nestjs/common');
const rates_update_service_1 = require('./rates_update.service');
const rates_module_1 = require('../../rates/rates.module');
let RatesCronModule = class RatesCronModule {};
exports.RatesCronModule = RatesCronModule;
exports.RatesCronModule = RatesCronModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [rates_module_1.RatesModule],
      providers: [rates_update_service_1.RatesCronUpdateService],
      exports: [rates_update_service_1.RatesCronUpdateService],
    }),
  ],
  RatesCronModule
);
//# sourceMappingURL=rates_update.module.js.map
