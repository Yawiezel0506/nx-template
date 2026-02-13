import { Injectable } from '@nestjs/common';

import { createLogger } from '@commerce/logger';

import { MetricsQueueService } from './metrics-queue.service';
import { RecordMetricParams } from '../types';

@Injectable()
export class MetricsClientService {
  private readonly logger = createLogger(MetricsClientService.name);

  constructor(private readonly metricsQueue: MetricsQueueService) {}

  recordMetric = (params: RecordMetricParams): void => {
    this.metricsQueue.recordMetric(params);
  };
}
