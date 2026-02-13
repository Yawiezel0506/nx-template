import { Injectable } from '@nestjs/common';

import { ShoppingCartClient } from '@commerce/connectX-gateway';
import { ProductOrder, ShoppingCart } from '@commerce/dtos';
import { BusinessEnrichmentService } from '@commerce/enrichers';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined } from '@commerce/tools';

import { CartValidator } from './cart.validator';
import { OutboxService } from '../../business/modules/outbox/outbox.service';
import { OrderPricingEngineService } from '../../business/modules/pricing-engine/pricing-engine.service';
import { ProductOrderAssembler } from '../../business/product-order.assembler';
import { ProductOrderValidator } from '../../business/product-order.validator';
import { ProductOrderMapper } from '../../contract/response';
import { ProductOrderPersistenceService } from '../../db';

/**
 * Use case that creates a product order from a validated shopping cart and persists it.
 */
@Injectable()
export class CreateProductOrderFromCartUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCartClient: ShoppingCartClient,
    private readonly cartValidator: CartValidator,
    private readonly productOrderAssembler: ProductOrderAssembler,
    private readonly enrichmentService: BusinessEnrichmentService,
    private readonly productOrderValidator: ProductOrderValidator,
    private readonly pricingEngine: OrderPricingEngineService,
    private readonly productOrderPersistenceService: ProductOrderPersistenceService,
    private readonly outboxService: OutboxService,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(CreateProductOrderFromCartUseCase.name);
  }

  /**
   * Creates a product order from a cart: loads cart via API, validates, assembles, processes, persists.
   * @param tenantId - Tenant identifier
   * @param cartId - Shopping cart id
   * @param cxReqContext - Request context for processing and outbox
   * @returns The created product order as DTO
   */
  async execute(
    tenantId: string,
    cartId: string,
    cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    const cart = await this.retrieveShoppingCart(cxReqContext, cartId);

    const validatedCart = this.cartValidator.validate(cart);

    const productOrderObject = await this.productOrderAssembler.fromCart(
      validatedCart,
      tenantId,
    );

    await this.enrichmentService.enrich(cxReqContext, productOrderObject);
    await this.productOrderValidator.validate(cxReqContext, productOrderObject);
    await this.pricingEngine.price(productOrderObject, cxReqContext);

    const outboxDocObject =
      this.outboxService.prepareCreateProductOrderOutboxObject(
        productOrderObject,
        cxReqContext,
      );

    const savedOrder =
      await this.productOrderPersistenceService.createWithOubox(
        tenantId,
        productOrderObject,
        outboxDocObject,
      );

    if (isDefined(savedOrder.__v)) {
      cxReqContext.setVersion(savedOrder.__v);
    }

    return this.productOrderMapper.toDTO(savedOrder);
  }

  private async retrieveShoppingCart(
    cxReqContext: CXReqContext,
    cartId: string,
  ): Promise<ShoppingCart> {
    const authContext = cxReqContext.getAuthContext();

    this.logger.debug('Retrieving shopping cart via API', {
      cartId,
      tenantId: authContext.tenantId,
    });

    const cart = await this.shoppingCartClient.getShoppingCartById(
      authContext,
      cartId,
    );

    this.logger.debug('Shopping cart retrieved successfully', {
      cartId: cart.id,
      tenantId: authContext.tenantId,
    });

    return cart;
  }
}
