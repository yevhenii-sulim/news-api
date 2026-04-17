import 'dotenv/config';

import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { ApiModule } from '~/api.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);
  const config = app.get(ConfigService);
  app.setGlobalPrefix('api');
  await app.listen(config.get('PORT') ?? 4000);
}
void bootstrap();
