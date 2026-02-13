import { Injectable, OnModuleDestroy } from '@nestjs/common';

import { createLogger } from '@commerce/logger';

import { KinesisClientService } from './kinesis-client.service';
import { MetricEvent, RecordMetricParams } from '../types';

interface QueuedEvent {
  event: MetricEvent;
  partitionKey: string;
}

@Injectable()
export class MetricsQueueService implements OnModuleDestroy {
  private readonly logger = createLogger(MetricsQueueService.name);

  private readonly queue: QueuedEvent[] = [];
  private readonly maxBatchSize: number;
  private readonly flushIntervalMs: number;
  private readonly maxQueueSize: number;

  private isProcessing = false;
  private flushTimer: NodeJS.Timeout | null = null;

  constructor(private readonly kinesisClient: KinesisClientService) {
    const maxBatchSize =
      process.env.METRICS_BATCH_SIZE &&
      parseInt(process.env.METRICS_BATCH_SIZE, 10);
    const flushIntervalMs =
      process.env.METRICS_FLUSH_INTERVAL_MS &&
      parseInt(process.env.METRICS_FLUSH_INTERVAL_MS, 10);
    const maxQueueSize =
      process.env.METRICS_MAX_QUEUE_SIZE &&
      parseInt(process.env.METRICS_MAX_QUEUE_SIZE, 10);

    if (!maxBatchSize || !flushIntervalMs || !maxQueueSize) {
      throw new Error(
        'METRICS_BATCH_SIZE, METRICS_FLUSH_INTERVAL_MS, and METRICS_MAX_QUEUE_SIZE must be set',
      );
    }

    this.maxBatchSize = maxBatchSize;
    this.flushIntervalMs = flushIntervalMs;
    this.maxQueueSize = maxQueueSize;

    this.startFlushTimer();
  }

  recordMetric = (params: RecordMetricParams): void => {
    const event: MetricEvent = {
      tenantId: params.tenantId,
      app: params.app,
      target: params.target,
      resource: params.resource,
      method: params.method,
      durationMs: params.durationMs,
      success: params.success,
      timestamp: Date.now(),
    };

    const partitionKey = `${event.tenantId}:${event.app}`;

    if (this.isProcessing && this.queue.length >= this.maxQueueSize) {
      this.logger.debug('Queue full and processing, dropping event', {
        queueSize: this.queue.length,
        maxQueueSize: this.maxQueueSize,
      });
      return;
    }

    this.queue.push({ event, partitionKey });

    if (this.queue.length >= this.maxBatchSize) {
      void this.flush();
    }
  };

  private startFlushTimer = (): void => {
    this.flushTimer = setInterval(() => {
      void this.flush();
    }, this.flushIntervalMs);
  };

  private flush = async (): Promise<void> => {
    if (this.isProcessing || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;

    try {
      const batch = this.queue.splice(0, this.maxBatchSize);
      await this.kinesisClient.sendBatch(batch);

      this.logger.debug('Flushed metrics batch', {
        batchSize: batch.length,
        remainingInQueue: this.queue.length,
      });
    } catch (error) {
      this.logger.error('Failed to flush metrics batch', {
        error: error instanceof Error ? error.message : 'Unknown error',
        batchSize: this.queue.length,
      });
    } finally {
      this.isProcessing = false;
    }
  };

  onModuleDestroy(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }

    if (this.queue.length > 0) {
      this.logger.info('Flushing remaining metrics on shutdown', {
        remainingCount: this.queue.length,
      });
      void this.flush();
    }
  }
}
