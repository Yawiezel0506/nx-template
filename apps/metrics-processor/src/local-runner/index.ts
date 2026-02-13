import { Context } from 'aws-lambda';

import { createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

import { handler } from '../main';
import { sampleMetricEvents } from './kinesis-events';
import { createMockContext } from './mock-context.factory';
import { createMockKinesisEvent } from './mock-event.factory';

export const isLocalMode = () => {
  const env = requireEnvVariable('ENV');
  return env === 'local';
};

export const runLocal = async () => {
  const logger = createLogger('LocalRunner');

  logger.info('🚀 Starting Lambda in LOCAL mode...\n');

  const requiredEnvVars = ['REDIS_HOST'];
  const missingEnvVars = requiredEnvVars.filter(
    (varName) => !process.env[varName],
  );

  if (missingEnvVars.length > 0) {
    logger.error('❌ Missing required environment variables:');
    missingEnvVars.forEach((varName) => logger.error(`   - ${varName}`));
    logger.error('\nExample:');
    logger.error(
      '  ENV=local REDIS_HOST=localhost REDIS_PORT=6379 nx serve metrics-processor',
    );
    process.exit(1);
  }

  logger.info('📋 Environment variables:');
  logger.info(`   ENV: ${process.env.ENV}`);
  logger.info(`   REDIS_HOST: ${process.env.REDIS_HOST}`);
  logger.info(`   REDIS_PORT: ${process.env.REDIS_PORT ?? 'not set'}`);
  logger.info(
    `   KINESIS_STREAM_NAME: ${process.env.KINESIS_STREAM_NAME ?? 'not set'}\n`,
  );

  logger.info(
    `📦 Creating mock Kinesis event with ${sampleMetricEvents.length} records...\n`,
  );

  const mockEvent = createMockKinesisEvent(sampleMetricEvents);
  const mockContext: Context = createMockContext();

  try {
    logger.info('⚡ Invoking Lambda handler...\n');
    await handler(mockEvent, mockContext);
    logger.info('\n✅ Successfully processed metrics batch!');
    process.exit(0);
  } catch (error) {
    logger.error('\n❌ Failed to process metrics batch:', {
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    process.exit(1);
  }
};
