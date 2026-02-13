import { createLogger } from '@commerce/logger';
import { MetricEvent } from '@commerce/metrics';

import { MetricsProcessorService } from './metrics-processor.service';

export class BatchProcessorService {
  private readonly logger = createLogger(BatchProcessorService.name);
  private readonly metricsProcessor: MetricsProcessorService;

  constructor() {
    this.metricsProcessor = new MetricsProcessorService();
  }

  processBatch = async (events: MetricEvent[]): Promise<void> => {
    const eventsByKey = new Map<string, MetricEvent[]>();

    events.forEach((event) => {
      const minuteTs = this.metricsProcessor.normalizeTimestamp(
        event.timestamp,
      );
      const key = this.metricsProcessor.buildRedisKey(
        event.tenantId,
        event.app,
        event.target,
        event.resource,
        event.method,
        minuteTs,
      );

      let keyEvents = eventsByKey.get(key);
      if (!keyEvents) {
        keyEvents = [];
        eventsByKey.set(key, keyEvents);
      }
      keyEvents.push(event);
    });

    const promises = Array.from(eventsByKey.entries()).map(([key, keyEvents]) =>
      this.metricsProcessor.processKeyBatch(key, keyEvents),
    );

    await Promise.all(promises);

    this.logger.debug('Completed batch processing', {
      totalEvents: events.length,
      uniqueKeys: eventsByKey.size,
    });
  };
}
