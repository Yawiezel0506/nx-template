import { Injectable } from '@nestjs/common';

import {
  DBTenantConnectionManager,
  Outbox,
  OutboxModelManager,
  UnitOfWorkService,
} from '@commerce/db';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { ProductOrderModelManager } from './product-order-model-manager.service';
import { ProductOrder, ProductOrderDocument } from './schemas';

@Injectable()
export class ProductOrderPersistenceService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly dbTenantConnectionManager: DBTenantConnectionManager,
    private readonly productOrderModelManager: ProductOrderModelManager,
    private readonly outboxModelManager: OutboxModelManager,
    private readonly unitOfWorkService: UnitOfWorkService,
  ) {
    this.logger = createLogger(ProductOrderPersistenceService.name);
  }

  /**
   * Persists the product order and outbox entry in a single transaction.
   * @param tenantId - Tenant identifier (used to obtain DB connection)
   * @param orderPayload - Product order plain object to persist
   * @param outboxPayload - Outbox entry for the order
   * @returns The persisted product order document
   */
  async createWithOubox(
    tenantId: string,
    orderPayload: ProductOrder,
    outboxPayload: Outbox,
  ): Promise<ProductOrderDocument> {
    const connection =
      await this.dbTenantConnectionManager.getConnection(tenantId);

    const ProductOrderModel =
      this.productOrderModelManager.getProductOrderModelByConnection(
        connection,
      );
    const OutboxModel =
      this.outboxModelManager.getOutboxModelByConnection(connection);

    const orderDoc = new ProductOrderModel(orderPayload);
    const outboxDoc = new OutboxModel(outboxPayload);

    const startTime = PerformanceUtil.mark();

    const savedDocs = await this.unitOfWorkService.commit(connection, [
      { name: 'order', doc: orderDoc },
      { name: 'outbox', doc: outboxDoc },
    ]);
    const order = savedDocs[0] as ProductOrderDocument;

    this.logger.debug('Product order persisted', {
      orderId: order.id,
      commitTimeMs: PerformanceUtil.msFrom(startTime),
    });

    return order;
  }
}
