import { Injectable } from '@nestjs/common';

import mongoose, { ConnectOptions, createConnection } from 'mongoose';

import { createLogger, CommerceLogger } from '@commerce/logger';
import { PerformanceUtil, requireEnvVariable } from '@commerce/tools';

import { getCommerceDbUriSecret } from './secret/commerce-db-uri-secret';
import { TenantConnection } from './types/tenant-connection';

@Injectable()
export class DBTenantConnectionManager {
  private readonly logger: CommerceLogger;
  private readonly connections = new Map<string, TenantConnection>();

  constructor() {
    this.logger = createLogger(this.constructor.name);
    this.setupMongooseDebug();
  }

  private setupMongooseDebug(): void {
    const env = requireEnvVariable('ENV');
    if (env === 'local') {
      mongoose.set('debug', (coll, method, query, doc, options) => {
        try {
          this.logger.silly('MONGO ->', {
            coll,
            method,
            query: JSON.stringify(query),
            doc: JSON.stringify(doc),
            options: JSON.stringify(options),
          });
        } catch (error) {
          this.logger.error('Error logging mongoose debug:', {
            error: String(error),
          });
        }
      });
    }
  }

  /**
   * Gets or creates a MongoDB connection for a specific tenant.
   * Connections are cached by tenant-id for reuse.
   *
   * @param tenantId - The tenant identifier (mandatory). Used as the database name.
   * @param maxPoolSize - Optional maximum pool size. Defaults to 5 if not specified.
   * @returns Promise<TenantConnection> - The MongoDB connection for the tenant.
   */
  async getConnection(
    tenantId: string,
    maxPoolSize?: number,
  ): Promise<TenantConnection> {
    // Check if connection already exists in cache
    const cachedConnection = this.connections.get(tenantId);
    if (cachedConnection && cachedConnection.readyState === 1) {
      this.logger.debug(`Using cached connection for tenant: ${tenantId}`);
      return cachedConnection;
    }

    // Create new connection
    this.logger.info(`Creating new connection for tenant: ${tenantId}`);
    const startTime = PerformanceUtil.mark();
    const connection = await this.createTenantConnection(tenantId, maxPoolSize);
    const initializationTime = PerformanceUtil.msFrom(startTime);

    this.logger.info(`New connection created for tenant: ${tenantId}`, {
      initializationTimeMs: initializationTime,
    });

    // Cache the connection
    this.connections.set(tenantId, connection);

    return connection;
  }

  /**
   * Creates a new MongoDB connection for a tenant.
   *
   * @param tenantId - The tenant identifier (used as database name).
   * @param maxPoolSize - Optional maximum pool size. Defaults to 5.
   * @returns Promise<TenantConnection> - The created MongoDB connection.
   */
  private async createTenantConnection(
    tenantId: string,
    maxPoolSize?: number,
  ): Promise<TenantConnection> {
    const { uri, options } = await this.createMongooseOptions(
      tenantId,
      maxPoolSize,
    );

    try {
      const connection = createConnection(uri, options) as TenantConnection;

      this.setupConnectionEventHandlers(connection, tenantId);

      // Wait for connection to be ready
      await connection.asPromise();

      return connection;
    } catch (error) {
      this.logger.error(
        `Failed to create connection for tenant ${tenantId}:`,
        error instanceof Error
          ? { message: error.message, stack: error.stack }
          : { error: String(error) },
      );
      throw error;
    }
  }

  private async createMongooseOptions(
    tenantId: string,
    maxPoolSize?: number,
  ): Promise<{
    uri: string;
    options: ConnectOptions;
  }> {
    const options: ConnectOptions = {
      retryWrites: false,
      maxIdleTimeMS: 30000,
      autoIndex: false,
      autoCreate: false,
      appName: 'shopping-cart-v3',
      maxPoolSize: maxPoolSize ?? 5,
      dbName: tenantId,
    };

    const env = requireEnvVariable('ENV');

    if (env === 'local') {
      const dbUri = requireEnvVariable('LOCAL_MONGODB_URI');
      return { uri: dbUri, options };
    }

    const secretValue = await getCommerceDbUriSecret();

    const pass = encodeURIComponent(secretValue.password);
    const uri = `mongodb://${secretValue.username}:${pass}@${secretValue.host}:${secretValue.port}/?tls=${secretValue.ssl}&tlsInsecure=true`;

    return { uri, options };
  }

  /**
   * Sets up event handlers for a MongoDB connection.
   *
   * @param connection - The MongoDB connection.
   * @param tenantId - The tenant identifier.
   */
  private setupConnectionEventHandlers(
    connection: TenantConnection,
    tenantId: string,
  ): void {
    connection.on('error', (error) => {
      this.logger.error(`MongoDB connection error for tenant ${tenantId}:`, {
        error,
      });
    });

    connection.on('disconnected', () => {
      this.logger.info(`Disconnected from MongoDB for tenant: ${tenantId}`);
    });
  }
}
