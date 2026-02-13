import { Module } from '@nestjs/common';

import { KinesisClientService } from './services/kinesis-client.service';
import { MetricsClientService } from './services/metrics-client.service';
import { MetricsQueueService } from './services/metrics-queue.service';

@Module({
  providers: [KinesisClientService, MetricsQueueService, MetricsClientService],
  exports: [MetricsClientService, MetricsQueueService],
})
export class MetricsModule {}
