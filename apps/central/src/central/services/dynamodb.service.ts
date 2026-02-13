import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { NodeHttpHandler } from '@smithy/node-http-handler';
import { HttpProxyAgent } from 'http-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';

import { RelatedParty } from '@commerce/dtos';
import { createLogger } from '@commerce/logger';

export const awsServiceConfig = () => {
  const serviceClientConfig: {
    requestHandler?: NodeHttpHandler;
    endpoint?: string;
  } = {};
  if (process.env.ENV === 'local') {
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

export interface EventItem {
  eventId: string;
  eventTime: number;
  entityType: string;
  entityId: string;
  entityName?: string;
  actionCode: string;
  actionMetadata?: Record<string, unknown>;
  actionDescription: string;
  channelId?: string;
  channelName?: string;
  tokenType?: string;
  principalId?: string;
  principalName?: string;
  bsnsUnit?: string;
  tenantId: string;
  relatedParty?: RelatedParty[];
  relatedEntities?: unknown[];
  eventSource: string;
  producer: string;
  domain?: string;
}

export class DynamoDBService {
  private readonly logger = createLogger('DynamoDBService');
  private readonly client: DynamoDBDocumentClient;
  private readonly tableName: string;

  constructor() {
    const tableName = process.env['DYNAMODB_TABLE_NAME'];
    if (!tableName) {
      throw new Error('DYNAMODB_TABLE_NAME environment variable is required');
    }
    this.tableName = tableName;

    const clientConfig = awsServiceConfig();

    const dynamoClient = new DynamoDBClient(clientConfig);
    this.client = DynamoDBDocumentClient.from(dynamoClient);

    const env = process.env.ENV;
    this.logger.info('DynamoDBService initialized', {
      tableName: this.tableName,
      endpoint: clientConfig.endpoint ?? 'default',
      env: env ?? 'not set',
      proxyConfigured: env === 'local',
    });
  }

  async getLatestEventsByTenant(tenantId: string): Promise<EventItem[]> {
    const pk = `TENANT#${tenantId}`;

    const command = new QueryCommand({
      TableName: this.tableName,
      KeyConditionExpression: 'PK = :pk',
      ExpressionAttributeValues: { ':pk': pk },
      ExpressionAttributeNames: { '#domain': 'domain' },
      ScanIndexForward: false,
      Limit: 10,
      ProjectionExpression:
        'eventId, eventTime, entityType, entityId, entityName, actionCode, actionMetadata, actionDescription, channelId, channelName, tokenType, principalId, principalName, bsnsUnit, tenantId, relatedParty, relatedEntities, eventSource, producer, #domain',
    });

    const response = await this.client.send(command);

    const items = (response.Items || []) as EventItem[];

    this.logger.info('Events retrieved from DynamoDB', {
      tableName: this.tableName,
      tenantId: tenantId,
      itemCount: items.length,
    });

    return items;
  }
}
