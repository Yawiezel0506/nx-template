import {
  GetSecretValueCommand,
  SecretsManagerClient,
} from '@aws-sdk/client-secrets-manager';
import { LRUCache } from 'lru-cache';

import { createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

const logger = createLogger('CommerceDbUriSecret');

const cache = new LRUCache({ ttl: 60 * 60 * 1000, ttlAutopurge: true }); // 1 hour TTL

const CACHE_KEY = 'commerce-db-uri-secret';

export interface CommerceDbUriSecret {
  username: string;
  password: string;
  host: string;
  port: string;
  ssl?: string;
}

export async function getCommerceDbUriSecret(): Promise<CommerceDbUriSecret> {
  if (!cache.has(CACHE_KEY)) {
    const secretName = requireEnvVariable('DB_URI_SECRET_NAME');

    logger.debug(
      `Commerce DB URI secret not in cache. Fetching secret: ${secretName}`,
    );
    const secretsManager = new SecretsManagerClient({});
    const response = await secretsManager.send(
      new GetSecretValueCommand({
        SecretId: secretName,
      }),
    );

    if (!response.SecretString) {
      throw new Error('Secret value is not available');
    }
    const data = JSON.parse(response.SecretString) as CommerceDbUriSecret;

    if (!data.username || !data.password || !data.host || !data.port) {
      throw new Error(
        'Secret value does not contain the necessary database uri details',
      );
    }

    cache.set(CACHE_KEY, data);
    return data;
  }
  logger.debug('Commerce DB URI secret value found in cache');
  return cache.get(CACHE_KEY) as CommerceDbUriSecret;
}
