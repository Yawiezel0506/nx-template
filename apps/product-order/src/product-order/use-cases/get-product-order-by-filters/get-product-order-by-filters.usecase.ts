import { Injectable } from '@nestjs/common';

import { ProductOrder } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { ProductOrderMapper } from '../../contract/response';
import { ProductOrderModelManager } from '../../db';

/**
 * Use case that lists product orders for a tenant with optional pagination and field selection.
 */
@Injectable()
export class GetProductOrderByFiltersUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOrderModelManager: ProductOrderModelManager,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(GetProductOrderByFiltersUseCase.name);
  }

  /**
   * Lists product orders for a tenant with optional pagination and field selection.
   * @param tenantId - Tenant identifier
   * @param limit - Max number of items to return
   * @param fields - Optional comma-separated field list for projection
   * @param offset - Optional skip count for pagination
   * @param includeTotalCount - If true, includes totalCount in the result
   * @returns Object with items array and optional totalCount
   */
  async execute(
    tenantId: string,
    limit: number,
    fields?: string,
    offset?: number,
    includeTotalCount = false,
  ): Promise<{ items: ProductOrder[]; totalCount?: number }> {
    const ProductOrderModel =
      await this.productOrderModelManager.getProductOrderModel(tenantId);

    const query = ProductOrderModel.find();

    if (fields) {
      const fieldsString = fields.split(',').join(' ');
      query.select(fieldsString);
    }

    if (offset && offset > 0) {
      query.skip(offset);
    }

    if (limit && limit > 0) {
      query.limit(limit);
    }

    const startTime = PerformanceUtil.mark();
    const [orderDocs, totalCount] = await Promise.all([
      query.lean().exec(),
      includeTotalCount ? ProductOrderModel.countDocuments().exec() : null,
    ]);
    const queryTime = PerformanceUtil.msFrom(startTime);

    const dtoOrders = this.productOrderMapper.toDTOs(orderDocs);

    this.logger.debug('Product orders retrieved', {
      tenantId,
      queryTimeMs: queryTime,
      count: dtoOrders.length,
      offset,
      limit,
      ...(includeTotalCount && { totalCount }),
    });

    return {
      items: dtoOrders,
      ...(includeTotalCount && totalCount !== null && { totalCount }),
    };
  }
}
