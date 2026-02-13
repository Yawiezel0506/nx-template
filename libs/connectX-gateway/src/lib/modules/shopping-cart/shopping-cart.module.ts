import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { ShoppingCartClient } from './client';
import { RequestHeadersModule } from '../../tools';
import { FullyInternalHttpConfigService } from '../../tools/http-config';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: FullyInternalHttpConfigService,
    }),
    RequestHeadersModule,
    MetricsModule,
  ],
  providers: [ShoppingCartClient],
  exports: [ShoppingCartClient],
})
export class ShoppingCartModule {}
