import { Context } from 'aws-lambda';
import { KinesisStreamEvent } from 'aws-lambda/trigger/kinesis-stream';

import { createLogger } from '@commerce/logger';
import { MetricEvent } from '@commerce/metrics';

import { BatchProcessorService } from './metrics/batch-processor.service';
import { validateEnvironmentVariables } from './validate-env';

// Validate environment variables at Lambda container initialization (cold start)
// This code runs once when the Lambda container is created, not on every invocation
validateEnvironmentVariables();

const batchProcessor = new BatchProcessorService();

const handler = async (
  event: KinesisStreamEvent,
  context: Context,
): Promise<void> => {
  const logger = createLogger('LambdaHandler');

  const events: MetricEvent[] = event.Records.map((record) => {
    const data = Buffer.from(record.kinesis.data, 'base64').toString('utf-8');
    return JSON.parse(data) as MetricEvent;
  });

  await batchProcessor.processBatch(events);

  logger.info('Successfully processed metrics batch', {
    recordCount: events.length,
    requestId: context.awsRequestId,
  });
};

export { handler };
