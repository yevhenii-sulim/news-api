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
exports.CoreModule = void 0;
const common_1 = require('@nestjs/common');
const config_1 = require('@nestjs/config');
const env_validation_1 = require('./config/env.validation');
const drizzle_module_1 = require('./drizzle/drizzle.module');
let CoreModule = class CoreModule {};
exports.CoreModule = CoreModule;
exports.CoreModule = CoreModule = __decorate(
  [
    (0, common_1.Module)({
      imports: [
        config_1.ConfigModule.forRoot({
          cache: true,
          isGlobal: true,
          validationSchema: env_validation_1.envValidationSchema,
        }),
        drizzle_module_1.DrizzleModule,
      ],
      exports: [drizzle_module_1.DrizzleModule],
    }),
  ],
  CoreModule
);
//# sourceMappingURL=core.module.js.map
