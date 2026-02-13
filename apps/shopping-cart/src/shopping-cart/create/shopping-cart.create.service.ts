import { Injectable } from '@nestjs/common';

import { DBTenantConnectionManager, OutboxModelManager } from '@commerce/db';
import { ShoppingCart as ShoppingCartDto } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { OutboxService } from '../../modules/outbox/outbox.service';
import { ShoppingCartMapper } from '../contract/response';
import {
  ShoppingCart as ShoppingCartDomain,
  ShoppingCartModelManager,
  ShoppingCartUnitOfWorkService,
} from '../db';
import { ShoppingCart } from '../shopping-cart';

@Injectable()
export class ShoppingCartCreateService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCart: ShoppingCart,
    private readonly shoppingCartModelManager: ShoppingCartModelManager,
    private readonly outboxModelManager: OutboxModelManager,
    private readonly dbTenantConnectionManager: DBTenantConnectionManager,
    private readonly unitOfWorkService: ShoppingCartUnitOfWorkService,
    private readonly outboxService: OutboxService,
    private readonly shoppingCartMapper: ShoppingCartMapper,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async create(
    tenantId: string,
    shoppingCartDomain: ShoppingCartDomain,
    cxReqContext: CXReqContext,
  ): Promise<ShoppingCartDto> {
    await this.shoppingCart.process(cxReqContext, shoppingCartDomain);

    const connection =
      await this.dbTenantConnectionManager.getConnection(tenantId);

    const ShoppingCartModel =
      this.shoppingCartModelManager.getShoppingCartModelByConnection(
        connection,
      );

    const startTime = PerformanceUtil.mark();

    try {
      const cartDoc = new ShoppingCartModel(shoppingCartDomain);

      const OutboxModel =
        this.outboxModelManager.getOutboxModelByConnection(connection);
      const outboxDocData =
        this.outboxService.prepareCreateShoppingCartOutboxDocument(
          cartDoc,
          cxReqContext,
        );
      const outboxDoc = new OutboxModel(outboxDocData);

      const { cart: savedCart } =
        await this.unitOfWorkService.commitShoppingCartChange(
          connection,
          cartDoc,
          outboxDoc,
        );

      if (isDefined(savedCart.__v)) {
        cxReqContext.setVersion(savedCart.__v);
      }

      const creationTime = PerformanceUtil.msFrom(startTime);

      const dtoCart = this.shoppingCartMapper.toDTO(savedCart);

      this.logger.debug(
        `Shopping cart created in database for tenant: ${tenantId}`,
        { creationTimeMs: creationTime, cartId: dtoCart.id },
      );

      this.logger.silly('Database response for created shopping cart', {
        tenantId,
        cartId: savedCart.id,
        response: dtoCart,
      });

      return dtoCart;
    } catch (error) {
      const creationTime = PerformanceUtil.msFrom(startTime);
      this.logger.error('Failed during shopping cart creation', {
        tenantId,
        cartId: shoppingCartDomain.id,
        creationTimeMs: creationTime,
      });
      throw error;
    }
  }
}
