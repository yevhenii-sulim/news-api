import * as Joi from 'joi';

// Validate env at startup (ConfigModule.forRoot).
// Keep .unknown(true) so extra env vars from hosting/CI won't break the app.
export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),

  PORT: Joi.number().port().default(4000),

  DATABASE_URL: Joi.string().required(),

  // News API (newsdata.io) for WorldNewsService
  API_BASE_URL: Joi.string().uri().required(),
  API_KEY: Joi.string().min(1).required(),

  // If you use JWT anywhere else
  CRON_TOKEN: Joi.string().min(1).required(),

  OPENAI_API_KEY: Joi.string().min(1).required(),
}).unknown(true);
