import { Injectable } from '@nestjs/common';

import {
  UnitOfWorkService,
  OutboxDocument,
  TenantConnection,
} from '@commerce/db';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { ShoppingCartDocument } from './schemas';

/**
 * Shopping cart specific unit-of-work service.
 * Provides typed transaction methods for shopping cart operations.
 */
@Injectable()
export class ShoppingCartUnitOfWorkService {
  private readonly logger: CommerceLogger;

  constructor(private readonly unitOfWorkService: UnitOfWorkService) {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Commits a shopping cart change along with its outbox entry in a single transaction.
   *
   * @param connection - Tenant database connection
   * @param cartDoc - Shopping cart document to save
   * @param outboxDoc - Outbox document for event publishing
   * @returns The saved cart and outbox documents
   */
  async commitShoppingCartChange(
    connection: TenantConnection,
    cartDoc: ShoppingCartDocument,
    outboxDoc: OutboxDocument,
  ): Promise<{ cart: ShoppingCartDocument; outbox: OutboxDocument }> {
    const transactionStartTime = PerformanceUtil.mark();

    const [cart, outbox] = await this.unitOfWorkService.commit(connection, [
      { name: 'cart', doc: cartDoc },
      { name: 'outbox', doc: outboxDoc },
    ]);

    const totalTime = PerformanceUtil.msFrom(transactionStartTime);

    this.logger.debug('Shopping cart change committed', {
      tenantId: connection.db.databaseName,
      cartId: cart.id,
      totalTimeMs: totalTime,
    });

    return {
      cart: cart as ShoppingCartDocument,
      outbox: outbox as OutboxDocument,
    };
  }
}
