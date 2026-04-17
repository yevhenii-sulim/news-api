import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { sql } from 'drizzle-orm';

import { Env } from '~/config/env.types';
import { FIAT_LIST } from '~/constants/rates';
import { rates, RateSelect } from '~/db/schema';
import { DrizzleService } from '~/drizzle/drizzle.service';
import { http } from '~/http/http-client';
import { CryptoEnum, CryptoIList, FiatIList } from '~/types/currencies';

@Injectable()
export class RatesService {
  constructor(
    private readonly drizzle: DrizzleService,
    private readonly config: ConfigService<Env>
  ) {}
  async getRates(): Promise<RateSelect[]> {
    const result: RateSelect[] = await this.drizzle.db.select().from(rates);
    return result;
  }

  async updateRatesCrypto(): Promise<void> {
    const params = new URLSearchParams({
      ids: `${CryptoEnum.BITCOIN},${CryptoEnum.TETHER},${CryptoEnum.ETHEREUM}`,
      vs_currencies: 'uah',
      include_24hr_change: 'true',
    });

    const { data } = await http.get<CryptoIList>(
      `${this.config.getOrThrow('URL_CRYPTO')}?${params.toString()}`
    );

    const cryptoList = [
      { symbol: 'BTC', id: CryptoEnum.BITCOIN },
      { symbol: 'ETH', id: CryptoEnum.ETHEREUM },
      { symbol: 'USDT', id: CryptoEnum.TETHER },
    ];

    for (const crypto of cryptoList) {
      const item = data[crypto.id];
      if (!item || item.uah == null) continue;

      const rateValue = String(item.uah);
      const change24hValue = item.uah_24h_change != null ? String(item.uah_24h_change) : null;

      try {
        await this.drizzle.db
          .insert(rates)
          .values({
            symbol: crypto.symbol,
            type: 'crypto',
            rate: rateValue,
            change24h: change24hValue,
            updatedAt: sql`NOW()`,
          })
          .onConflictDoUpdate({
            target: [rates.symbol, rates.type],
            set: {
              rate: rateValue,
              change24h: change24hValue,
              updatedAt: sql`NOW()`,
            },
          });
      } catch (error) {
        console.log(error);
      }
    }
    console.log('success');
  }

  async updateRatesFiat(): Promise<void> {
    const { data } = await http.get<FiatIList[]>(`${this.config.getOrThrow('URL_FIAT_FIN')}?json}`);

    for (const fiat of data) {
      const item = fiat.cc;
      if (!FIAT_LIST.includes(item)) continue;

      const rateValue = fiat.rate.toFixed(2);
      try {
        await this.drizzle.db
          .insert(rates)
          .values({
            symbol: item,
            type: 'fiat',
            rate: rateValue,
            change24h: null,
            updatedAt: sql`NOW()`,
          })
          .onConflictDoUpdate({
            target: [rates.symbol, rates.type],
            set: {
              rate: rateValue,
              updatedAt: sql`NOW()`,
            },
          });
      } catch (error) {
        console.log(error);
      }
    }
    console.log('fiat success');
  }
}
