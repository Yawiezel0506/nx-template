import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  QueryCommand,
  QueryCommandInput,
} from '@aws-sdk/lib-dynamodb';
import { Cache } from 'cache-manager';
import { Request } from 'express';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

import { AuthContext } from '../types';

interface ApiKeyRecord {
  key: string;
  id: string;
  tenantId: string;
  enabled: boolean;
  createdBy: string;
  roles?: string;
  region?: string;
  description?: string;
  createdAt?: string;
  expiresAt?: string;
}

const API_KEY_CACHE_TTL = 60 * 60 * 1000; // 1 hour in milliseconds

@Injectable()
export class ApiKeyService {
  private readonly logger: CommerceLogger;
  private docClient: DynamoDBDocumentClient | null = null;
  private readonly apiKeyTableName: string;

  constructor(@Inject(CACHE_MANAGER) private readonly cache: Cache) {
    this.logger = createLogger(ApiKeyService.name);

    const apiKeyTableName = requireEnvVariable('API_KEY_TABLE_NAME');
    this.apiKeyTableName = apiKeyTableName;
  }

  private getDocClient(): DynamoDBDocumentClient {
    if (!this.docClient) {
      const client = new DynamoDBClient({});
      this.docClient = DynamoDBDocumentClient.from(client);
    }
    return this.docClient;
  }

  async authenticate(req: Request, apiKey: string): Promise<AuthContext> {
    const apiKeyRecord = await this.getApiKey(apiKey);

    if (!apiKeyRecord) {
      this.logger.info('Invalid API key provided');
      throw new UnauthorizedException();
    }

    return this.populateAuthorizer(req, apiKeyRecord);
  }
  async getApiKey(apiKey: string): Promise<ApiKeyRecord | undefined> {
    const cacheKey = `api-key:${apiKey}`;

    // Check cache first
    const cachedRecord = await this.cache.get<ApiKeyRecord>(cacheKey);
    if (cachedRecord) {
      this.logger.debug('API key found in cache');
      return cachedRecord;
    }

    try {
      const params: QueryCommandInput = {
        TableName: this.apiKeyTableName,
        KeyConditionExpression: '#key = :apiKey',
        ExpressionAttributeNames: {
          '#key': 'key',
        },
        ExpressionAttributeValues: {
          ':apiKey': apiKey,
        },
      };

      const command = new QueryCommand(params);
      const response = await this.getDocClient().send(command);

      if (response.Count === 1 && response.Items) {
        const record = response.Items[0] as ApiKeyRecord;
        // Cache the result for 1 hour
        await this.cache.set(cacheKey, record, API_KEY_CACHE_TTL);
        this.logger.debug('API key cached');
        return record;
      }

      return;
    } catch (error) {
      this.logger.error('Failed to query API key from DynamoDB', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }

  private populateAuthorizer(
    req: Request,
    apiKeyRecord: ApiKeyRecord,
  ): AuthContext {
    const authContext: AuthContext = {
      callerType: 'user',
      tenantId: apiKeyRecord.tenantId,
      principalId: apiKeyRecord.createdBy,
      sessionId: apiKeyRecord.id,
      businessRoles: (apiKeyRecord.roles || '').split(' '),
      xApiKey:
        typeof req.headers['x-api-key'] === 'string'
          ? req.headers['x-api-key']
          : undefined,
      channel:
        typeof req.headers['x-channel-id'] === 'string'
          ? req.headers['x-channel-id']
          : 'unknown',
    };
    return authContext;
  }
}
