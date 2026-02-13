import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { ProductOfferingQualificationClient } from './client';
import { HttpConfigService } from '../../../tools/http-config';
import { RequestHeadersModule } from '../../../tools/request-headers';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    RequestHeadersModule,
    MetricsModule,
  ],
  providers: [ProductOfferingQualificationClient],
  exports: [ProductOfferingQualificationClient],
})
export class ProductOfferingQualificationModule {}
