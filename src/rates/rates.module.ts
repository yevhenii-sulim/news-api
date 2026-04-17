import { Module } from '@nestjs/common';

import { DrizzleModule } from '~/drizzle/drizzle.module';

import { RatesController } from './rates.controller';
import { RatesService } from './rates.service';

@Module({
  imports: [DrizzleModule],
  controllers: [RatesController],
  providers: [RatesService],
  exports: [RatesService],
})
export class RatesModule {}
