import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { ProductSpecificationClient } from './client';
import { HttpConfigService } from '../../../tools/http-config';
import { RequestHeadersModule } from '../../../tools/request-headers';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    RequestHeadersModule,
    CacheModule.register({
      ttl: 10000, // 10 seconds default TTL
      max: 1000, // Maximum 1000 items
    }),
    MetricsModule,
  ],
  providers: [ProductSpecificationClient],
  exports: [ProductSpecificationClient],
})
export class ProductSpecificationModule {}
