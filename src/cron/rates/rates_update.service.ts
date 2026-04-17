import { Injectable } from '@nestjs/common';

import { RatesService } from '~/rates/rates.service';

@Injectable()
export class RatesCronUpdateService {
  constructor(private readonly ratesService: RatesService) {}

  async updateRates() {
    await this.ratesService.updateRatesCrypto();
    await this.ratesService.updateRatesFiat();
  }
}
