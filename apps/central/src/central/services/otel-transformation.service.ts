import { Injectable } from '@nestjs/common';

import {
  OpenTelemetryMetricsResponseDto,
  MetricItemDto,
  TimeWindowDto,
} from '../dto/otel-metrics-response.dto';
import { AggregatedMetrics } from '../types/metrics-aggregation.types';
import { msToSeconds } from '../utils/date-time.util';

@Injectable()
export class OtelTransformationService {
  transformToOtelFormat(
    aggregatedMetrics: AggregatedMetrics[],
    requestedTimeWindow: {
      start: number;
      end: number;
      durationSeconds: number;
      durationMinutes: number;
    },
  ): OpenTelemetryMetricsResponseDto {
    // Use requested time window (same for all metrics)
    const timeWindow: TimeWindowDto = {
      startTime: this.timestampToIso(requestedTimeWindow.start),
      endTime: this.timestampToIso(requestedTimeWindow.end),
      durationSeconds: requestedTimeWindow.durationSeconds,
      durationMinutes: requestedTimeWindow.durationMinutes,
    };

    // Transform each aggregated metric to a metric item
    const metrics: MetricItemDto[] = aggregatedMetrics.map((aggregated) => ({
      attributes: {
        'service.name': aggregated.app,
        'peer.service': aggregated.target,
        'http.route': aggregated.resource,
        'http.request.method': aggregated.method,
      },
      metrics: {
        'http.client.request.duration': {
          unit: 's',
          requests: {
            total: aggregated.metrics.total,
            success: aggregated.metrics.successCount,
            error: aggregated.metrics.errorCount,
          },
          summary: {
            avg: msToSeconds(aggregated.metrics.avgMs),
            min: msToSeconds(aggregated.metrics.minMs),
            max: msToSeconds(aggregated.metrics.maxMs),
            p50: msToSeconds(aggregated.metrics.p50Ms),
            p95: msToSeconds(aggregated.metrics.p95Ms),
            p99: msToSeconds(aggregated.metrics.p99Ms),
          },
        },
      },
    }));

    return {
      timeWindow,
      data: metrics,
    };
  }

  private timestampToIso(timestamp: number): string {
    return new Date(timestamp).toISOString();
  }
}
