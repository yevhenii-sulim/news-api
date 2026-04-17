import { Module } from '@nestjs/common';

import { RatesCronUpdateService } from '~/cron/rates/rates_update.service';
import { RatesModule } from '~/rates/rates.module';

@Module({
  imports: [RatesModule],
  providers: [RatesCronUpdateService],
  exports: [RatesCronUpdateService],
})
export class RatesCronModule {}
