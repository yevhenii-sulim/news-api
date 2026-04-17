import { ConfigService } from '@nestjs/config';
import { Env } from '~/config/env.types';
import { RateSelect } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';
export declare class RatesService {
  private readonly drizzle;
  private readonly config;
  constructor(drizzle: DrizzleService, config: ConfigService<Env>);
  getRates(): Promise<RateSelect[]>;
  updateRatesCrypto(): Promise<void>;
  updateRatesFiat(): Promise<void>;
}
