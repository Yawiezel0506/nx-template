import { Injectable } from '@nestjs/common';

import { AuditMetadata, Outbox, OutboxStatus } from '@commerce/db';
import { CXReqContext } from '@commerce/request';

import { OutboxEventType } from './constant';
import { ProductOrderMapper } from '../../../contract/response';
import { ProductOrder as ProductOrderDomain } from '../../../db';

@Injectable()
export class OutboxService {
  constructor(private readonly productOrderMapper: ProductOrderMapper) {}

  /**
   * Prepares outbox document for product order creation.
   * Maps domain object to DTO before storing in outbox.
   * @param productOrder - Product order domain object (plain object or Mongoose document)
   * @param cxReqContext - Request context
   * @returns Outbox entry ready for persistence
   */
  prepareCreateProductOrderOutboxObject(
    productOrder: ProductOrderDomain,
    cxReqContext: CXReqContext,
  ): Outbox {
    const channelId = cxReqContext.getChannelId();
    const callerType = cxReqContext.getCallerType();
    const principalId = cxReqContext.getPrincipalId();

    const auditMetadata: AuditMetadata = {
      callerType,
      principalId,
      channelId,
    };

    const productOrderDto = this.productOrderMapper.toDTO(productOrder);

    return {
      eventType: OutboxEventType.PRODUCT_ORDER_CREATE,
      status: OutboxStatus.PENDING,
      eventPayload: {
        productOrder: productOrderDto,
        auditMetadata,
      },
    };
  }
}
