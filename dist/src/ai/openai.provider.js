'use strict';
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.openaiProvider = exports.OPENAI = void 0;
const config_1 = require('@nestjs/config');
const openai_1 = __importDefault(require('openai'));
exports.OPENAI = Symbol('OPENAI');
exports.openaiProvider = {
  provide: exports.OPENAI,
  inject: [config_1.ConfigService],
  useFactory: config => {
    const apiKey = config.getOrThrow('OPENAI_API_KEY');
    return new openai_1.default({ apiKey });
  },
};
//# sourceMappingURL=openai.provider.js.map
