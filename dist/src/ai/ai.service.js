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
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.AiService = void 0;
const common_1 = require('@nestjs/common');
const openai_1 = __importDefault(require('openai'));
const ai_category_1 = require('./ai-category');
const ai_language_category_1 = require('./ai-language_category');
const openai_provider_1 = require('./openai.provider');
let AiService = class AiService {
  openai;
  constructor(openai) {
    this.openai = openai;
  }
  async classifyArticle(title, description) {
    const response = await this.openai.responses.create({
      model: 'gpt-5-nano',
      input: [
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: (0, ai_category_1.buildCategoryPrompt)(title, description),
            },
          ],
        },
      ],
    });
    return (0, ai_category_1.parseAiCategory)(response.output_text);
  }
  async enrichWorldArticle(title, description) {
    const response = await this.openai.responses.create({
      model: 'gpt-5-nano',
      input: [
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: (0, ai_language_category_1.buildWorldEnrichmentPrompt)(title, description),
            },
          ],
        },
      ],
    });
    return (0, ai_language_category_1.parseAiEnrichment)(response.output_text);
  }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate(
  [
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(openai_provider_1.OPENAI)),
    __metadata('design:paramtypes', [openai_1.default]),
  ],
  AiService
);
//# sourceMappingURL=ai.service.js.map
