import { Injectable } from '@nestjs/common';

import {
  KinesisClient,
  PutRecordCommand,
  PutRecordsCommand,
  PutRecordsRequestEntry,
} from '@aws-sdk/client-kinesis';

import { createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

import { MetricEvent } from '../types';

@Injectable()
export class KinesisClientService {
  private readonly logger = createLogger(KinesisClientService.name);
  private readonly kinesisClient: KinesisClient;
  private readonly streamName: string | undefined;

  constructor() {
    this.streamName = requireEnvVariable('KINESIS_STREAM_NAME');

    this.kinesisClient = new KinesisClient({});
  }

  sendSingleRecord = async (
    event: MetricEvent,
    partitionKey: string,
  ): Promise<void> => {
    const command = new PutRecordCommand({
      StreamName: this.streamName,
      PartitionKey: partitionKey,
      Data: Buffer.from(JSON.stringify(event)),
    });

    await this.kinesisClient.send(command);
  };

  sendBatch = async (
    records: Array<{ event: MetricEvent; partitionKey: string }>,
  ): Promise<void> => {
    if (records.length === 0) {
      return;
    }

    const kinesisRecords: PutRecordsRequestEntry[] = records.map(
      ({ event, partitionKey }) => ({
        PartitionKey: partitionKey,
        Data: Buffer.from(JSON.stringify(event)),
      }),
    );

    const command = new PutRecordsCommand({
      StreamName: this.streamName,
      Records: kinesisRecords,
    });

    const response = await this.kinesisClient.send(command);

    if (response.FailedRecordCount && response.FailedRecordCount > 0) {
      this.logger.warn('Some records failed to send to Kinesis', {
        failedCount: response.FailedRecordCount,
        totalCount: records.length,
      });
    }

    this.logger.debug('Successfully sent batch to Kinesis', {
      batchSize: records.length,
      failedCount: response.FailedRecordCount || 0,
    });
  };
}
