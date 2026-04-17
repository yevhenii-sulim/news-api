import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
export declare const OPENAI: unique symbol;
export declare const openaiProvider: {
  provide: symbol;
  inject: (typeof ConfigService)[];
  useFactory: (config: ConfigService) => OpenAI;
};
