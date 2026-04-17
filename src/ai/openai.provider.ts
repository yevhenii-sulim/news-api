import { ConfigService } from '@nestjs/config';

import OpenAI from 'openai';

// Token for DI
export const OPENAI = Symbol('OPENAI');

export const openaiProvider = {
  provide: OPENAI,
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    const apiKey = config.getOrThrow<string>('OPENAI_API_KEY');
    return new OpenAI({ apiKey });
  },
};
