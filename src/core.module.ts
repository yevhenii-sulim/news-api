import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { envValidationSchema } from '~/config/env.validation';
import { DrizzleModule } from '~/drizzle/drizzle.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    DrizzleModule,
  ],
  exports: [DrizzleModule],
})
export class CoreModule {}
