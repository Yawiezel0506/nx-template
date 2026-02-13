import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { BillingAccountClient } from './client';
import { HttpConfigService } from '../../../tools/http-config';
import { RequestHeadersModule } from '../../../tools/request-headers';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    CacheModule.register({
      isGlobal: false,
      ttl: 60 * 60 * 1000, // 1 hour default TTL
    }),
    RequestHeadersModule,
    MetricsModule,
  ],
  providers: [BillingAccountClient],
  exports: [BillingAccountClient],
})
export class BillingAccountModule {}
