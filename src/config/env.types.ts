export type Env = {
  NODE_ENV: 'development' | 'test' | 'production';
  PORT: number;
  DATABASE_URL: string;
  API_KEY: string;
  API_BASE_URL: string;
  OPENAI_API_KEY: string;
  CRON_TOKEN: string;
  URL_FIAT_FIN: string;
  URL_CRYPTO: string;
};
