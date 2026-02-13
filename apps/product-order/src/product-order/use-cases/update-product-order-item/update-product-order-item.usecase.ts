import { ConflictException, Injectable } from '@nestjs/common';

import { Error as MongooseError } from 'mongoose';

import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { BusinessEnrichmentService } from '@commerce/enrichers';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { validateAndSetVersion } from '@commerce/patch';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { OrderPricingEngineService } from '../../business/modules/pricing-engine/pricing-engine.service';
import { ProductOrderAssembler } from '../../business/product-order.assembler';
import { ProductOrderValidator } from '../../business/product-order.validator';
import { ProductOrderMapper } from '../../contract/response';
import { GetProductOrderByIdUseCase } from '../get-product-order-by-id/get-product-order-by-id.usecase';

/**
 * Use case that updates a single product order item with version check, then enriches and prices.
 */
@Injectable()
export class UpdateProductOrderItemUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly getProductOrderByIdUseCase: GetProductOrderByIdUseCase,
    private readonly productOrderAssembler: ProductOrderAssembler,
    private readonly enrichmentService: BusinessEnrichmentService,
    private readonly productOrderValidator: ProductOrderValidator,
    private readonly pricingEngine: OrderPricingEngineService,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(UpdateProductOrderItemUseCase.name);
  }

  /**
   * Updates a single product order item: loads document, checks version, applies item update, processes, persists.
   * @param tenantId - Tenant identifier
   * @param orderId - Product order id
   * @param itemId - Id of the item to update
   * @param updatePayload - Partial item fields to merge
   * @param clientVersion - Expected document version (from x-version header)
   * @param cxReqContext - Request context for enrichment and pricing
   * @returns The updated product order as DTO
   */
  async execute(
    tenantId: string,
    orderId: string,
    itemId: string,
    updatePayload: Partial<ProductOrderItem>,
    clientVersion: number,
    cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    const existingDocument =
      await this.getProductOrderByIdUseCase.findOneDocument(tenantId, orderId);

    validateAndSetVersion(
      existingDocument,
      clientVersion,
      orderId,
      'Product order',
    );

    this.productOrderAssembler.updateItem(
      existingDocument,
      itemId,
      updatePayload,
    );

    await this.enrichmentService.enrich(cxReqContext, existingDocument);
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

    this.logger.debug('Product order item updated', {
      orderId,
      itemId,
      saveTimeMs: saveTime,
    });

    return this.productOrderMapper.toDTO(existingDocument);
  }
}
