import { Injectable } from '@nestjs/common';

import Redis, { RedisOptions } from 'ioredis';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

@Injectable()
export class RedisService {
  private readonly logger: CommerceLogger;
  private readonly redis: Redis;
  private readonly host: string;
  private readonly port: number;

  constructor() {
    this.logger = createLogger(RedisService.name);

    const host = requireEnvVariable('REDIS_HOST');
    const portEnv = requireEnvVariable('REDIS_PORT');

    this.host = host;
    this.port = parseInt(portEnv, 10);

    if (isNaN(this.port)) {
      throw new Error('REDIS_PORT must be a valid number');
    }

    const env = process.env.ENV;
    const isLocal = env === 'local';

    const redisConfig: RedisOptions = {
      host: this.host,
      port: this.port,
      maxRetriesPerRequest: null,
      retryStrategy: () => null,
    };

    if (!isLocal) {
      redisConfig.tls = {
        rejectUnauthorized: true,
        servername: this.host,
      };
    }

    this.redis = new Redis(redisConfig);

    this.redis.on('error', (error) => {
      this.logger.error('Redis connection error', {
        error: error,
        host: this.host,
        port: this.port,
      });
    });

    this.redis.on('connect', () => {
      this.logger.info('Redis connected', {
        host: this.host,
        port: this.port,
        env: process.env.ENV,
      });
    });
  }

  async getMetricsForKeys(
    keys: string[],
  ): Promise<Map<string, Record<string, string>>> {
    if (keys.length === 0) {
      return new Map();
    }

    const pipeline = this.redis.pipeline();
    keys.forEach((key) => {
      pipeline.hgetall(key);
    });

    const results = await pipeline.exec();
    if (!results) {
      throw new Error('Pipeline execution returned null');
    }

    const metricsMap = new Map<string, Record<string, string>>();

    keys.forEach((key, index) => {
      const [, result] = results[index];
      const hashData = result as Record<string, string>;
      if (hashData && Object.keys(hashData).length > 0) {
        metricsMap.set(key, hashData);
      }
    });

    return metricsMap;
  }

  async getMetricsByPattern(
    pattern: string,
  ): Promise<Map<string, Record<string, string>>> {
    const keys: string[] = [];
    let cursor = '0';

    do {
      const result = await this.redis.scan(
        cursor,
        'MATCH',
        pattern,
        'COUNT',
        1000,
      );
      cursor = result[0];
      keys.push(...result[1]);
    } while (cursor !== '0');

    if (keys.length === 0) {
      return new Map();
    }

    return this.getMetricsForKeys(keys);
  }
}
