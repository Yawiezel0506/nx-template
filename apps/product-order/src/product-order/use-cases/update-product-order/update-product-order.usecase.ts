import { ConflictException, Injectable } from '@nestjs/common';

import { Error as MongooseError } from 'mongoose';

import { ProductOrder } from '@commerce/dtos';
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
 * Use case that updates a product order (PATCH) with version check, then enriches and prices.
 */
@Injectable()
export class UpdateProductOrderUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly getProductOrderByIdUseCase: GetProductOrderByIdUseCase,
    private readonly productOrderAssembler: ProductOrderAssembler,
    private readonly enrichmentService: BusinessEnrichmentService,
    private readonly productOrderValidator: ProductOrderValidator,
    private readonly pricingEngine: OrderPricingEngineService,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(UpdateProductOrderUseCase.name);
  }

  /**
   * Updates a product order (PATCH): loads document, checks version, applies update, processes, persists.
   * @param id - Product order id
   * @param updatePayload - Patch payload (merge or JSON Patch)
   * @param cxReqContext - Request context (tenant, content-type, version, enrichment)
   * @returns The updated product order as DTO
   */
  async execute(
    id: string,
    updatePayload: Parameters<ProductOrderAssembler['applyUpdate']>[1],
    cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    const tenantId = cxReqContext.getTenantId();
    const contentType = cxReqContext.getContentType();
    const clientVersion = cxReqContext.requireVersion();

    const existingDocument =
      await this.getProductOrderByIdUseCase.findOneDocument(tenantId, id);

    validateAndSetVersion(existingDocument, clientVersion, id, 'Product order');

    this.productOrderAssembler.applyUpdate(
      existingDocument,
      updatePayload,
      contentType,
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

    this.logger.debug('Product order updated', {
      orderId: id,
      updateTimeMs: saveTime,
    });

    return this.productOrderMapper.toDTO(existingDocument);
  }
}
