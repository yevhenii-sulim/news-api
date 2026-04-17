import { RatesService } from './rates.service';
export declare class RatesController {
  private readonly rateService;
  constructor(rateService: RatesService);
  getRates(): Promise<
    {
      symbol: string;
      type: 'fiat' | 'crypto';
      rate: string;
      change24h: string | null;
      updatedAt: Date;
    }[]
  >;
}
