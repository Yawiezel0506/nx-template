import { Injectable } from '@nestjs/common';

import { Model } from 'mongoose';

import { DBTenantConnectionManager, TenantConnection } from '@commerce/db';
import { CommerceLogger, createLogger } from '@commerce/logger';

import {
  ProductOrder,
  ProductOrderSchema,
} from './schemas/product-order.schema';

@Injectable()
export class ProductOrderModelManager {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly tenantConnectionManager: DBTenantConnectionManager,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Gets the ProductOrder model for a specific tenant.
   * Uses the tenant connection manager to get the connection and creates/returns the model.
   *
   * @param tenantId - The tenant identifier (mandatory).
   * @param maxPoolSize - Optional maximum pool size. Defaults to 5 if not specified.
   * @returns Promise<Model<ProductOrderDocument>> - The Mongoose model for ProductOrder.
   */
  async getProductOrderModel(
    tenantId: string,
    maxPoolSize?: number,
  ): Promise<Model<ProductOrder>> {
    const connection = await this.tenantConnectionManager.getConnection(
      tenantId,
      maxPoolSize,
    );

    return this.getProductOrderModelByConnection(connection);
  }

  /**
   * Gets the ProductOrder model for a given database connection.
   * Uses an existing connection to create or retrieve the ProductOrder model.
   *
   * @param connection - The Mongoose connection object (mandatory).
   * @returns Model<ProductOrderDocument> - The Mongoose model for ProductOrder.
   * @throws Error if the connection is invalid or closed.
   */
  getProductOrderModelByConnection(
    connection: TenantConnection,
  ): Model<ProductOrder> {
    const modelName = 'ProductOrder';

    if (connection.models[modelName]) {
      this.logger.debug(`ProductOrder model retrieved from connection cache`, {
        tenantId: connection.name,
      });
      return connection.models[modelName];
    }

    this.logger.debug(`ProductOrder model newly created for connection`, {
      tenantId: connection.name,
    });
    return connection.model(modelName, ProductOrderSchema);
  }
}
