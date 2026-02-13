import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { NodeHttpHandler } from '@smithy/node-http-handler';
import { HttpProxyAgent } from 'http-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';

import { createLogger } from '@commerce/logger';
import { getEnvVariable } from '@commerce/tools';

import type { BusinessEvent } from '../types/business-event.types';

export const awsServiceConfig = () => {
  const serviceClientConfig: {
    requestHandler?: NodeHttpHandler;
    endpoint?: string;
  } = {};
  const env = getEnvVariable('ENV');
  if (env === 'local') {
    const httpProxy = process.env.http_proxy;
    const httpsProxy = process.env.https_proxy;
    if (httpProxy && httpsProxy) {
      serviceClientConfig['requestHandler'] = new NodeHttpHandler({
        httpAgent: new HttpProxyAgent(httpProxy),
        httpsAgent: new HttpsProxyAgent(httpsProxy),
      });
    }
  }
  if (process.env['DYNAMODB_ENDPOINT']) {
    serviceClientConfig.endpoint = process.env['DYNAMODB_ENDPOINT'];
  }
  return serviceClientConfig;
};

export class DynamoDBService {
  private readonly logger = createLogger('DynamoDBService');
  private readonly client: DynamoDBDocumentClient;
  private readonly tableName: string;
  private readonly ttlRetentionDays: number;

  constructor() {
    const tableName = process.env['DYNAMODB_TABLE_NAME'];
    if (!tableName) {
      throw new Error('DYNAMODB_TABLE_NAME environment variable is required');
    }
    this.tableName = tableName;
    const ttlDays = process.env['TTL_RETENTION_DAYS'];
    this.ttlRetentionDays = ttlDays ? parseInt(ttlDays, 10) : 90;

    const clientConfig = awsServiceConfig();

    const dynamoClient = new DynamoDBClient(clientConfig);
    this.client = DynamoDBDocumentClient.from(dynamoClient);

    const env = getEnvVariable('ENV');
    this.logger.info('DynamoDBService initialized', {
      tableName: this.tableName,
      endpoint: clientConfig.endpoint ?? 'default',
      env: env ?? 'not set',
      proxyConfigured: env === 'local',
    });
  }

  async putItem(businessEvent: BusinessEvent): Promise<void> {
    try {
      const s = String(businessEvent.eventTime);
      const date = new Date(
        Date.UTC(
          Number(s.slice(0, 4)),
          Number(s.slice(4, 6)) - 1,
          Number(s.slice(6, 8)),
          Number(s.slice(8, 10)),
          Number(s.slice(10, 12)),
          Number(s.slice(12, 14)),
        ),
      );
      const retentionDate = new Date(date);
      retentionDate.setDate(retentionDate.getDate() + this.ttlRetentionDays);
      const ttl = Math.floor(retentionDate.getTime() / 1000);

      const PK = `TENANT#${businessEvent.tenantId}`;
      const SK = `TS#${businessEvent.eventTime}#EID#${businessEvent.eventId}`;

      const item = { ...businessEvent, PK, SK, ttl };

      const command = new PutCommand({
        TableName: this.tableName,
        Item: item,
      });

      await this.client.send(command);

      this.logger.info('Item written to DynamoDB', {
        tableName: this.tableName,
        entityType: businessEvent.entityType,
        entityId: businessEvent.entityId,
        eventTime: businessEvent.eventTime,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error('Failed to write item to DynamoDB', {
        tableName: this.tableName,
        entityType: businessEvent.entityType,
        entityId: businessEvent.entityId,
        error: errorMessage,
      });
      throw error;
    }
  }
}
