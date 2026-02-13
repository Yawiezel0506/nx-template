import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { RequestHeadersModule } from '../../tools';
import { HttpConfigService } from '../../tools/http-config';
import { CustomerManagementClient } from '../customer-management/client';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    RequestHeadersModule,
    MetricsModule,
  ],
  providers: [CustomerManagementClient],
  exports: [CustomerManagementClient],
})
export class CustomerManagementModule {}
