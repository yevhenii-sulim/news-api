export interface CryptoI {
  uah: number;
  uah_24h_change: number;
}
export interface CryptoIList {
  bitcoin: CryptoI;
  ethereum: CryptoI;
  tether: CryptoI;
}
export interface FiatIList {
  r030: number;
  txt: string;
  rate: number;
  cc: string;
  exchangedate: string;
  special: string | null;
}
export declare enum CryptoEnum {
  BITCOIN = 'bitcoin',
  ETHEREUM = 'ethereum',
  TETHER = 'tether',
  RATES = 'rates',
}
