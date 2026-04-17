'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
require('dotenv/config');
const config_1 = require('@nestjs/config');
const core_1 = require('@nestjs/core');
const api_module_1 = require('./api.module');
async function bootstrap() {
  const app = await core_1.NestFactory.create(api_module_1.ApiModule);
  const config = app.get(config_1.ConfigService);
  app.setGlobalPrefix('api');
  await app.listen(config.get('PORT') ?? 4000);
}
void bootstrap();
//# sourceMappingURL=main.js.map
