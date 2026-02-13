import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { MetricsModule } from '@commerce/metrics';

import { ExitPointClient } from './client';
import { HttpConfigService } from '../../tools/http-config';

@Module({
  imports: [
    HttpModule.registerAsync({
      useClass: HttpConfigService,
    }),
    MetricsModule,
  ],
  providers: [ExitPointClient],
  exports: [ExitPointClient],
})
export class ExitPointModule {}
