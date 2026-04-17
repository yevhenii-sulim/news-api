import { RatesService } from '~/rates/rates.service';
export declare class RatesCronUpdateService {
  private readonly ratesService;
  constructor(ratesService: RatesService);
  updateRates(): Promise<void>;
}
