import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

import { CoreModule } from '~/core.module';
import { HealthModule } from '~/health/health.module';
import { RatesModule } from '~/rates/rates.module';
import { UkrNewsModule } from '~/ukr_news/ukr_news.module';
import { WorldNewsModule } from '~/world_news/world_news.module';

@Module({
  imports: [
    CoreModule,
    ThrottlerModule.forRoot([{ ttl: seconds(60), limit: 200 }]),
    HealthModule,
    UkrNewsModule,
    WorldNewsModule,
    RatesModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class ApiModule {}
