import { Injectable } from '@nestjs/common';

import type {
  CancelProductOrder,
  CancelProductOrder_Create,
} from '@commerce/dtos';
import { TaskStateEnum } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { generateCancelProductOrderHref } from '@commerce/response';

import { CancelProductOrderMapper } from '../../product-order/contract/response';
import { CancelProductOrderRepositoryService } from '../repository/cancel-product-order.repository.service';

@Injectable()
export class CancelProductOrderCreateService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly repository: CancelProductOrderRepositoryService,
    private readonly cancelProductOrderMapper: CancelProductOrderMapper,
  ) {
    this.logger = createLogger(CancelProductOrderCreateService.name);
  }

  async create(dto: CancelProductOrder_Create): Promise<CancelProductOrder> {
    const now = new Date().toISOString();
    const id = this.createId();

    const newCancelOrder: CancelProductOrder = {
      ...dto,
      id,
      href: generateCancelProductOrderHref(id),
      state: TaskStateEnum.Acknowledged,
      effectiveCancellationDate: now,
    };

    this.repository.add(newCancelOrder);

    return this.cancelProductOrderMapper.toDTO(newCancelOrder);
  }

  private createId(): string {
    return `cpo-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 11)}`;
  }
}
