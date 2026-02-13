import { KinesisStreamEvent } from 'aws-lambda/trigger/kinesis-stream';

import { MetricEvent } from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

export const createMockKinesisEvent = (
  events: MetricEvent[],
): KinesisStreamEvent => {
  const streamName = requireEnvVariable('KINESIS_STREAM_NAME');
  const region = 'us-east-1';

  return {
    Records: events.map((event, index) => ({
      kinesis: {
        data: Buffer.from(JSON.stringify(event)).toString('base64'),
        partitionKey: `${event.tenantId}:${event.app}`,
        sequenceNumber: `${Date.now()}-${index}`,
        approximateArrivalTimestamp: Date.now() / 1000,
        kinesisSchemaVersion: '1.0',
      },
      eventSource: 'aws:kinesis',
      eventVersion: '1.0',
      eventID: `shardId-000000000000:${Date.now()}-${index}`,
      eventName: 'aws:kinesis:record',
      invokeIdentityArn: 'arn:aws:iam::123456789012:role/test-role',
      awsRegion: region,
      eventSourceARN: `arn:aws:kinesis:${region}:123456789012:stream/${streamName}`,
    })),
  };
};
