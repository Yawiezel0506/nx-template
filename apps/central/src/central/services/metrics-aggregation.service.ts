import { Injectable } from '@nestjs/common';

import { createLogger, CommerceLogger } from '@commerce/logger';

import { RedisService } from './redis.service';
import {
  AggregationParams,
  AggregatedData,
  AggregatedMetrics,
} from '../types/metrics-aggregation.types';
import { calculatePercentile } from '../utils/histogram-calculator.util';

@Injectable()
export class MetricsAggregationService {
  private readonly logger: CommerceLogger;

  constructor(private readonly redisService: RedisService) {
    this.logger = createLogger(MetricsAggregationService.name);
  }

  async aggregateMetrics(
    tenantId: string,
    params: AggregationParams,
  ): Promise<AggregatedMetrics[]> {
    this.logger.info('Aggregating metrics', {
      tenantId,
      app: params.app,
      target: params.target,
      resource: params.resource,
      method: params.method,
      from: params.from,
      to: params.to,
    });

    // Build key pattern (includes wildcard for minute timestamp)
    const pattern = this.buildKeyPattern({ ...params, tenantId });

    // Scan Redis for all keys matching the pattern
    const allKeysMap = await this.redisService.getMetricsByPattern(pattern);

    // Filter keys by time window (last part should be minute timestamp)
    const filteredKeys = Array.from(allKeysMap.keys()).filter((key) => {
      try {
        const parsed = this.parseRedisKey(key);
        return parsed.minuteTs >= params.from && parsed.minuteTs <= params.to;
      } catch {
        return false;
      }
    });

    if (filteredKeys.length === 0) {
      this.logger.info('No metrics found for pattern and time window', {
        pattern,
        from: params.from,
        to: params.to,
      });
      return [];
    }

    // Group keys by combination (tenantId/app/target/resource/method)
    const groups = this.groupMetricsByCombination(filteredKeys);

    // Get all metrics for filtered keys
    const allMetrics = await this.redisService.getMetricsForKeys(filteredKeys);

    // Aggregate each combination
    const results: AggregatedMetrics[] = [];

    groups.forEach((combinationKeys) => {
      // Get metrics for this combination
      const combinationMetrics = new Map<string, Record<string, string>>();
      combinationKeys.forEach((key) => {
        const metrics = allMetrics.get(key);
        if (metrics) {
          combinationMetrics.set(key, metrics);
        }
      });

      if (combinationMetrics.size === 0) {
        return;
      }

      // Aggregate hash fields
      const aggregatedData = this.aggregateHashFields(combinationMetrics);

      if (aggregatedData.count === 0) {
        return;
      }

      // Extract combination details from first key
      const parsed = this.parseRedisKey(combinationKeys[0]);

      // Use requested time window (not actual data timestamps)
      // This shows the user the time range they requested, even if data only exists for part of it
      const actualStart = params.from;
      const actualEnd = params.to;
      const durationSeconds = Math.floor((actualEnd - actualStart) / 1000);
      const durationMinutes = Math.floor(durationSeconds / 60);

      // Calculate statistics
      const avgMs = aggregatedData.totalTimeMs / aggregatedData.count;
      const p50Ms = calculatePercentile(aggregatedData.ranges, 50);
      const p95Ms = calculatePercentile(aggregatedData.ranges, 95);
      const p99Ms = calculatePercentile(aggregatedData.ranges, 99);

      // Cap percentiles at actual max value
      const cappedP50Ms = Math.min(p50Ms, aggregatedData.maxMs);
      const cappedP95Ms = Math.min(p95Ms, aggregatedData.maxMs);
      const cappedP99Ms = Math.min(p99Ms, aggregatedData.maxMs);

      results.push({
        tenantId: parsed.tenantId,
        app: parsed.app,
        target: parsed.target,
        resource: parsed.resource,
        method: parsed.method,
        timeWindow: {
          start: actualStart,
          end: actualEnd,
          durationSeconds,
          durationMinutes,
        },
        metrics: {
          total: aggregatedData.count,
          successCount: aggregatedData.successCount,
          errorCount: aggregatedData.errorCount,
          minMs: aggregatedData.minMs,
          maxMs: aggregatedData.maxMs,
          avgMs,
          p50Ms: cappedP50Ms,
          p95Ms: cappedP95Ms,
          p99Ms: cappedP99Ms,
        },
      });
    });

    this.logger.info('Metrics aggregation completed', {
      tenantId,
      resultCount: results.length,
    });

    return results;
  }

  private buildKeyPattern(params: AggregationParams): string {
    const parts = [params.tenantId];

    parts.push(params.app || '*');
    parts.push(params.target || '*');
    parts.push(params.resource || '*');
    parts.push(params.method || '*');
    parts.push('*'); // timestamp wildcard

    return parts.join(';');
  }

  private parseRedisKey(key: string): {
    tenantId: string;
    app: string;
    target: string;
    resource: string;
    method: string;
    minuteTs: number;
  } {
    const parts = key.split(';');
    if (parts.length !== 6) {
      throw new Error(`Invalid Redis key format: ${key}`);
    }

    return {
      tenantId: parts[0],
      app: parts[1],
      target: parts[2],
      resource: parts[3],
      method: parts[4],
      minuteTs: parseInt(parts[5], 10),
    };
  }

  private groupMetricsByCombination(keys: string[]): Map<string, string[]> {
    const groups = new Map<string, string[]>();

    keys.forEach((key) => {
      try {
        const parsed = this.parseRedisKey(key);
        // Group by tenantId/app/target/resource/method
        const combination = `${parsed.tenantId};${parsed.app};${parsed.target};${parsed.resource};${parsed.method}`;

        if (!groups.has(combination)) {
          groups.set(combination, []);
        }

        groups.get(combination)!.push(key);
      } catch (error) {
        this.logger.warn('Invalid Redis key format', { key, error });
      }
    });

    return groups;
  }

  private aggregateHashFields(
    metrics: Map<string, Record<string, string>>,
  ): AggregatedData {
    let count = 0;
    let totalTimeMs = 0;
    let minMs = Infinity;
    let maxMs = -Infinity;
    let successCount = 0;
    let errorCount = 0;
    const ranges = new Array(11).fill(0);

    Array.from(metrics.values()).forEach((hashData) => {
      const hashCount = parseInt(hashData.count || '0', 10);
      const hashTotalTimeMs = parseInt(hashData.totalTimeMs || '0', 10);
      const hashMinMs = parseInt(hashData.minMs || '0', 10);
      const hashMaxMs = parseInt(hashData.maxMs || '0', 10);
      const hashSuccessCount = parseInt(hashData.successCount || '0', 10);
      const hashErrorCount = parseInt(hashData.errorCount || '0', 10);

      count += hashCount;
      totalTimeMs += hashTotalTimeMs;
      successCount += hashSuccessCount;
      errorCount += hashErrorCount;

      if (hashMinMs >= 0 && (minMs === Infinity || hashMinMs < minMs)) {
        minMs = hashMinMs;
      }

      if (hashMaxMs >= 0 && (maxMs === -Infinity || hashMaxMs > maxMs)) {
        maxMs = hashMaxMs;
      }

      // Aggregate buckets
      ranges.forEach((_, i) => {
        const bucketCount = parseInt(hashData[`bucket${i}`] || '0', 10);
        ranges[i] += bucketCount;
      });
    });

    return {
      count,
      totalTimeMs,
      minMs: minMs === Infinity ? 0 : minMs,
      maxMs: maxMs === -Infinity ? 0 : maxMs,
      successCount,
      errorCount,
      ranges,
    };
  }
}
