import { Injectable } from '@nestjs/common';

import { Model } from 'mongoose';

import { createLogger, CommerceLogger } from '@commerce/logger';

import { TenantConnection } from '../connection';
import { Outbox, OutboxSchema } from '../schema/outbox/outbox.schema';

@Injectable()
export class OutboxModelManager {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(this.constructor.name);
  }
  /**
   * Gets the Outbox model for a given database connection.
   * Uses an existing connection to create or retrieve the Outbox model.
   *
   * @param connection - The Mongoose connection object (mandatory).
   * @returns Model<OutboxDocument> - The Mongoose model for Outbox.
   * @throws Error if the connection is invalid or closed.
   *
   * @example
   * const connection = await tenantConnectionManager.getConnection(tenantId);
   * const model = outboxModelManager.getOutboxModelByConnection(connection);
   */
  getOutboxModelByConnection(connection: TenantConnection): Model<Outbox> {
    const modelName = 'Outbox';

    // Check if model already exists for this connection
    if (connection.models[modelName]) {
      this.logger.debug(`Outbox model retrieved from connection cache`, {
        tenantId: connection.name,
      });
      return connection.models[modelName];
    }

    // Create and return the model using the pre-defined schema
    this.logger.debug(`Outbox model newly created for connection`, {
      tenantId: connection.name,
    });
    return connection.model(modelName, OutboxSchema);
  }
}
