import Redis, { RedisOptions } from 'ioredis';

import { createLogger } from '@commerce/logger';
import { MetricEvent } from '@commerce/metrics';
import { getEnvVariable, requireEnvVariable } from '@commerce/tools';

export class MetricsProcessorService {
  private readonly logger = createLogger(MetricsProcessorService.name);
  private readonly redis: Redis;
  private readonly ttlSeconds = 900;

  private readonly updateMinMaxScript = `
    local key = KEYS[1]
    local batchMin = tonumber(ARGV[1])
    local batchMax = tonumber(ARGV[2])

    local currentMin = redis.call('HGET', key, 'minMs')
    local currentMax = redis.call('HGET', key, 'maxMs')

    if currentMin == false or tonumber(currentMin) > batchMin then
      redis.call('HSET', key, 'minMs', batchMin)
    end

    if currentMax == false or tonumber(currentMax) < batchMax then
      redis.call('HSET', key, 'maxMs', batchMax)
    end
  `;

  constructor() {
    this.redis = this.initializeRedis();
  }

  private initializeRedis(): Redis {
    const host = requireEnvVariable('REDIS_HOST');
    const portEnv = requireEnvVariable('REDIS_PORT');

    const port = parseInt(portEnv, 10);

    const env = getEnvVariable('ENV');
    const isLocal = env === 'local';

    const redisConfig: RedisOptions = {
      host,
      port,
      maxRetriesPerRequest: null,
      retryStrategy: () => null,
    };

    if (!isLocal) {
      redisConfig.tls = {
        rejectUnauthorized: true,
        servername: host,
      };
    }

    const redis = new Redis(redisConfig);

    redis.on('error', (error) => {
      this.logger.error('Redis connection error', {
        error,
        host,
        port,
      });
    });

    redis.on('connect', () => {
      this.logger.info('Redis connected', { host, port });
    });

    return redis;
  }

  processKeyBatch = async (
    key: string,
    events: MetricEvent[],
  ): Promise<void> => {
    const pipeline = this.redis.pipeline();

    let successCount = 0;
    let errorCount = 0;

    for (const event of events) {
      const range = this.calculateLogRange(event.durationMs);
      pipeline.hincrby(key, 'count', 1);
      pipeline.hincrby(key, 'totalTimeMs', event.durationMs);
      pipeline.hincrby(key, `bucket${range}`, 1);

      if (event.success) {
        successCount++;
      } else {
        errorCount++;
      }
    }

    // Increment success/error counts
    if (successCount > 0) {
      pipeline.hincrby(key, 'successCount', successCount);
    }
    if (errorCount > 0) {
      pipeline.hincrby(key, 'errorCount', errorCount);
    }

    pipeline.expire(key, this.ttlSeconds);

    const results = await pipeline.exec();
    if (!results) {
      throw new Error('Pipeline execution returned null');
    }

    const failedResults = results.filter((result) => result[0] !== null);
    if (failedResults.length > 0) {
      const errorMessages = failedResults.map((result) =>
        result[0] instanceof Error ? result[0].message : String(result[0]),
      );
      throw new Error(`Redis pipeline errors: ${errorMessages.join(', ')}`);
    }

    const durations = events.map((event) => event.durationMs);
    const batchMin = Math.min(...durations);
    const batchMax = Math.max(...durations);

    await this.redis.eval(
      this.updateMinMaxScript,
      1,
      key,
      batchMin.toString(),
      batchMax.toString(),
    );

    this.logger.debug('Processed metrics batch for key', {
      key,
      eventCount: events.length,
      min: batchMin,
      max: batchMax,
    });
  };

  normalizeTimestamp = (timestamp: number): number => {
    return Math.floor(timestamp / 60000) * 60000;
  };

  buildRedisKey = (
    tenantId: string,
    app: string,
    target: string,
    resource: string,
    method: string,
    minuteTs: number,
  ): string => {
    return `${tenantId};${app};${target};${resource};${method};${minuteTs}`;
  };

  private calculateLogRange = (durationMs: number): number => {
    if (durationMs < 1) {
      return 0;
    }
    const logValue = Math.floor(Math.log2(durationMs));
    return Math.min(10, Math.max(0, logValue));
  };
}
