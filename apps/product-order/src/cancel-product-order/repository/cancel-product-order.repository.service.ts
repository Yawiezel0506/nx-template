import { Injectable, NotFoundException } from '@nestjs/common';

import type { CancelProductOrder } from '@commerce/dtos';
import { createLogger, CommerceLogger } from '@commerce/logger';

@Injectable()
export class CancelProductOrderRepositoryService {
  private cancelProductOrders: CancelProductOrder[] = [];
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(CancelProductOrderRepositoryService.name);
  }

  findAll(): CancelProductOrder[] {
    return this.cancelProductOrders;
  }

  findOne(id: string): CancelProductOrder {
    const cancelOrder = this.cancelProductOrders.find((item) => item.id === id);
    if (!cancelOrder) {
      this.logger.warn('Cancel product order not found', { id });
      throw new NotFoundException(`Cancel product order ${id} was not found`);
    }
    return cancelOrder;
  }

  add(cancelOrder: CancelProductOrder): void {
    this.cancelProductOrders = [cancelOrder, ...this.cancelProductOrders];
  }
}
