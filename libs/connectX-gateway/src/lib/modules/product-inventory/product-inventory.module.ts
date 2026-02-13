import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { ProductInventoryClient } from './client';
import { RequestHeadersModule } from '../../../lib/tools';
import { HttpConfigService } from '../../tools/http-config';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    RequestHeadersModule,
    CacheModule.register({
      ttl: 60000, // 1 minute in milliseconds
      max: 1000, // Maximum 1000 items
    }),
    MetricsModule,
  ],
  providers: [ProductInventoryClient],
  exports: [ProductInventoryClient],
})
export class ProductInventoryModule {}
