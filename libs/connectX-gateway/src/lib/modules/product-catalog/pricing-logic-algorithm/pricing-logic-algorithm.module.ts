import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { HttpConfigService } from '../../../tools/http-config';
import { RequestHeadersModule } from '../../../tools/request-headers';
import { PricingLogicAlgorithmClient } from '../pricing-logic-algorithm/client';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    RequestHeadersModule,
    MetricsModule,
  ],
  providers: [PricingLogicAlgorithmClient],
  exports: [PricingLogicAlgorithmClient],
})
export class LogicAlgorithmModule {}
