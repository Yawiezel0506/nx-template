import { Injectable } from '@nestjs/common';

import { Model } from 'mongoose';

import { DBTenantConnectionManager, TenantConnection } from '@commerce/db';
import { CommerceLogger, createLogger } from '@commerce/logger';

import {
  ShoppingCart,
  ShoppingCartSchema,
} from './schemas/shopping-cart.schema';

@Injectable()
export class ShoppingCartModelManager {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly tenantConnectionManager: DBTenantConnectionManager,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Gets the ShoppingCart model for a specific tenant.
   * Uses the tenant connection manager to get the connection and creates/returns the model.
   *
   * @param tenantId - The tenant identifier (mandatory).
   * @param maxPoolSize - Optional maximum pool size. Defaults to 5 if not specified.
   * @returns Promise<Model<ShoppingCartDocument>> - The Mongoose model for ShoppingCart.
   */
  async getShoppingCartModel(
    tenantId: string,
    maxPoolSize?: number,
  ): Promise<Model<ShoppingCart>> {
    const connection = await this.tenantConnectionManager.getConnection(
      tenantId,
      maxPoolSize,
    );

    return this.getShoppingCartModelByConnection(connection);
  }

  /**
   * Gets the ShoppingCart model for a given database connection.
   * Uses an existing connection to create or retrieve the ShoppingCart model.
   *
   * @param connection - The Mongoose connection object (mandatory).
   * @returns Model<ShoppingCartDocument> - The Mongoose model for ShoppingCart.
   * @throws Error if the connection is invalid or closed.
   */
  getShoppingCartModelByConnection(
    connection: TenantConnection,
  ): Model<ShoppingCart> {
    const modelName = 'ShoppingCart';

    if (connection.models[modelName]) {
      this.logger.debug(`ShoppingCart model retrieved from connection cache`, {
        tenantId: connection.name,
      });
      return connection.models[modelName];
    }

    this.logger.debug(`ShoppingCart model newly created for connection`, {
      tenantId: connection.name,
    });
    return connection.model(modelName, ShoppingCartSchema);
  }
}
