import { Injectable } from '@nestjs/common';

import type { CancelProductOrder } from '@commerce/dtos';
import { createLogger, CommerceLogger } from '@commerce/logger';
import {
  paginate,
  selectFields,
  selectFieldsFromArray,
} from '@commerce/request';

import { CancelProductOrderMapper } from '../../product-order/contract/response';
import { CancelProductOrderRepositoryService } from '../repository/cancel-product-order.repository.service';

@Injectable()
export class CancelProductOrderReadService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly repository: CancelProductOrderRepositoryService,
    private readonly cancelProductOrderMapper: CancelProductOrderMapper,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  findAll(
    limit: number,
    fields?: string,
    offset?: number,
    includeTotalCount = false,
  ): { items: CancelProductOrder[]; totalCount?: number } {
    const allCancelOrders = this.repository.findAll();
    const { items, totalCount } = paginate(allCancelOrders, offset, limit);

    const dtoOrders = this.cancelProductOrderMapper.toDTOs(items);
    const filteredItems: CancelProductOrder[] = fields
      ? (selectFieldsFromArray(dtoOrders, fields) as CancelProductOrder[])
      : dtoOrders;

    return {
      items: filteredItems,
      ...(includeTotalCount && { totalCount }),
    };
  }

  findOne(id: string, fields?: string): CancelProductOrder {
    const cancelOrder = this.repository.findOne(id);
    const dtoOrder = this.cancelProductOrderMapper.toDTO(cancelOrder);
    return fields
      ? (selectFields(dtoOrder, fields) as CancelProductOrder)
      : dtoOrder;
  }
}
