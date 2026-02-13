import { ConflictException, Injectable } from '@nestjs/common';

import { Error as MongooseError } from 'mongoose';

import { ProductOrder } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { OrderPricingEngineService } from '../../business/modules/pricing-engine/pricing-engine.service';
import { ProductOrderAssembler } from '../../business/product-order.assembler';
import { ProductOrderValidator } from '../../business/product-order.validator';
import { ProductOrderMapper } from '../../contract/response';
import { GetProductOrderByIdUseCase } from '../get-product-order-by-id/get-product-order-by-id.usecase';

/**
 * Use case that removes a product order item from an existing product order.
 */
@Injectable()
export class RemoveProductOrderItemUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly getProductOrderByIdUseCase: GetProductOrderByIdUseCase,
    private readonly productOrderAssembler: ProductOrderAssembler,
    private readonly productOrderValidator: ProductOrderValidator,
    private readonly pricingEngine: OrderPricingEngineService,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(RemoveProductOrderItemUseCase.name);
  }

  /**
   * Removes an item from the product order, runs enrichment/pricing, and persists.
   * @param tenantId - Tenant identifier
   * @param orderId - Product order id
   * @param itemId - Id of the item to remove
   * @param cxReqContext - Request context for enrichment and pricing
   * @returns The updated product order as DTO
   */
  async execute(
    tenantId: string,
    orderId: string,
    itemId: string,
    cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    const existingDocument =
      await this.getProductOrderByIdUseCase.findOneDocument(tenantId, orderId);

    this.productOrderAssembler.removeItem(existingDocument, itemId);

    await this.productOrderValidator.validate(cxReqContext, existingDocument);
    await this.pricingEngine.price(existingDocument, cxReqContext);

    const saveStartTime = PerformanceUtil.mark();

    try {
      await existingDocument.save();
      if (isDefined(existingDocument.__v)) {
        cxReqContext.setVersion(existingDocument.__v);
      }
    } catch (error) {
      if (error instanceof MongooseError.VersionError) {
        throw new ConflictException(
          `Product order ${existingDocument.id} has been modified. Please get the latest version and try again.`,
        );
      }
      throw error;
    }

    const saveTime = PerformanceUtil.msFrom(saveStartTime);

    this.logger.debug('Product order item removed', {
      orderId,
      itemId,
      saveTimeMs: saveTime,
    });

    return this.productOrderMapper.toDTO(existingDocument);
  }
}
