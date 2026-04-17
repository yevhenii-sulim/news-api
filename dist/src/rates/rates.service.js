'use strict';
var __decorate =
  (this && this.__decorate) ||
  function (decorators, target, key, desc) {
    var c = arguments.length,
      r =
        c < 3
          ? target
          : desc === null
            ? (desc = Object.getOwnPropertyDescriptor(target, key))
            : desc,
      d;
    if (typeof Reflect === 'object' && typeof Reflect.decorate === 'function')
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if ((d = decorators[i]))
          r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return (c > 3 && r && Object.defineProperty(target, key, r), r);
  };
var __metadata =
  (this && this.__metadata) ||
  function (k, v) {
    if (typeof Reflect === 'object' && typeof Reflect.metadata === 'function')
      return Reflect.metadata(k, v);
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.RatesService = void 0;
const common_1 = require('@nestjs/common');
const config_1 = require('@nestjs/config');
const drizzle_orm_1 = require('drizzle-orm');
const rates_1 = require('../constants/rates');
const schema_1 = require('../db/schema');
const drizzle_service_1 = require('../drizzle/drizzle.service');
const http_client_1 = require('../http/http-client');
const currencies_1 = require('../types/currencies');
let RatesService = class RatesService {
  drizzle;
  config;
  constructor(drizzle, config) {
    this.drizzle = drizzle;
    this.config = config;
  }
  async getRates() {
    const result = await this.drizzle.db.select().from(schema_1.rates);
    return result;
  }
  async updateRatesCrypto() {
    const params = new URLSearchParams({
      ids: `${currencies_1.CryptoEnum.BITCOIN},${currencies_1.CryptoEnum.TETHER},${currencies_1.CryptoEnum.ETHEREUM}`,
      vs_currencies: 'uah',
      include_24hr_change: 'true',
    });
    const { data } = await http_client_1.http.get(
      `${this.config.getOrThrow('URL_CRYPTO')}?${params.toString()}`
    );
    const cryptoList = [
      { symbol: 'BTC', id: currencies_1.CryptoEnum.BITCOIN },
      { symbol: 'ETH', id: currencies_1.CryptoEnum.ETHEREUM },
      { symbol: 'USDT', id: currencies_1.CryptoEnum.TETHER },
    ];
    for (const crypto of cryptoList) {
      const item = data[crypto.id];
      if (!item || item.uah == null) continue;
      const rateValue = String(item.uah);
      const change24hValue = item.uah_24h_change != null ? String(item.uah_24h_change) : null;
      try {
        await this.drizzle.db
          .insert(schema_1.rates)
          .values({
            symbol: crypto.symbol,
            type: 'crypto',
            rate: rateValue,
            change24h: change24hValue,
            updatedAt: (0, drizzle_orm_1.sql)`NOW()`,
          })
          .onConflictDoUpdate({
            target: [schema_1.rates.symbol, schema_1.rates.type],
            set: {
              rate: rateValue,
              change24h: change24hValue,
              updatedAt: (0, drizzle_orm_1.sql)`NOW()`,
            },
          });
      } catch (error) {
        console.log(error);
      }
    }
    console.log('success');
  }
  async updateRatesFiat() {
    const { data } = await http_client_1.http.get(
      `${this.config.getOrThrow('URL_FIAT_FIN')}?json}`
    );
    for (const fiat of data) {
      const item = fiat.cc;
      if (!rates_1.FIAT_LIST.includes(item)) continue;
      const rateValue = fiat.rate.toFixed(2);
      try {
        await this.drizzle.db
          .insert(schema_1.rates)
          .values({
            symbol: item,
            type: 'fiat',
            rate: rateValue,
            change24h: null,
            updatedAt: (0, drizzle_orm_1.sql)`NOW()`,
          })
          .onConflictDoUpdate({
            target: [schema_1.rates.symbol, schema_1.rates.type],
            set: {
              rate: rateValue,
              updatedAt: (0, drizzle_orm_1.sql)`NOW()`,
            },
          });
      } catch (error) {
        console.log(error);
      }
    }
    console.log('fiat success');
  }
};
exports.RatesService = RatesService;
exports.RatesService = RatesService = __decorate(
  [
    (0, common_1.Injectable)(),
    __metadata('design:paramtypes', [drizzle_service_1.DrizzleService, config_1.ConfigService]),
  ],
  RatesService
);
//# sourceMappingURL=rates.service.js.map
