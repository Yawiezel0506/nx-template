import { Injectable, NotFoundException } from '@nestjs/common';

import { ProductOrder } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { ProductOrderMapper } from '../../contract/response';
import { ProductOrderDocument, ProductOrderModelManager } from '../../db';

/**
 * Use case that retrieves a single product order by id, with optional field selection.
 * Also exposes findOneDocument for internal use by other use cases.
 */
@Injectable()
export class GetProductOrderByIdUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOrderModelManager: ProductOrderModelManager,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(GetProductOrderByIdUseCase.name);
  }

  /**
   * Retrieves a product order by id with optional field selection.
   * @param tenantId - Tenant identifier
   * @param id - Product order id
   * @param fields - Optional comma-separated field list for projection
   * @param cxReqContext - Request context for setting version
   * @returns The product order as DTO
   * @throws NotFoundException if order not found
   */
  async execute(
    id: string,
    fields: string | undefined,
    cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    const tenantId = cxReqContext.getTenantId();
    const ProductOrderModel =
      await this.productOrderModelManager.getProductOrderModel(tenantId);
    const query = ProductOrderModel.findOne({ id });

    if (fields) {
      const fieldsString = fields.split(',').join(' ');
      query.select(fieldsString);
    }

    const startTime = PerformanceUtil.mark();
    const orderDoc = await query.lean().exec();
    const queryTime = PerformanceUtil.msFrom(startTime);

    if (!orderDoc) {
      throw new NotFoundException(`Product order ${id} was not found`);
    }

    if (isDefined(orderDoc.__v)) {
      cxReqContext.setVersion(orderDoc.__v);
    }

    this.logger.debug('Product order retrieved', {
      tenantId,
      orderId: id,
      queryTimeMs: queryTime,
    });

    return this.productOrderMapper.toDTO(orderDoc);
  }

  /**
   * Retrieves the product order as a Mongo document (for mutation by other use cases).
   * @param tenantId - Tenant identifier
   * @param id - Product order id
   * @returns The product order document (not lean)
   * @throws NotFoundException if order not found
   */
  async findOneDocument(
    tenantId: string,
    id: string,
  ): Promise<ProductOrderDocument> {
    const ProductOrderModel =
      await this.productOrderModelManager.getProductOrderModel(tenantId);

    const startTime = PerformanceUtil.mark();
    const orderDoc = await ProductOrderModel.findOne({ id }).exec();
    const queryTime = PerformanceUtil.msFrom(startTime);

    if (!orderDoc) {
      throw new NotFoundException(`Product order ${id} was not found`);
    }

    this.logger.debug('Product order document retrieved', {
      tenantId,
      orderId: id,
      queryTimeMs: queryTime,
    });

    return orderDoc;
  }
}
