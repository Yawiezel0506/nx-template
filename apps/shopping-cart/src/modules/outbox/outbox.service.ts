import { Injectable } from '@nestjs/common';

import { Outbox, OutboxStatus } from '@commerce/db';
import { CXReqContext } from '@commerce/request';

import { OutboxEventType } from './constant';
import { ShoppingCartMapper } from '../../shopping-cart/contract/response';
import { ShoppingCartDocument } from '../../shopping-cart/db';

@Injectable()
export class OutboxService {
  constructor(private readonly shoppingCartMapper: ShoppingCartMapper) {}

  prepareCreateShoppingCartOutboxDocument(
    shoppingCartDoc: ShoppingCartDocument,
    cxReqContext: CXReqContext,
  ): Outbox {
    const channelId = cxReqContext.requireChannelId();
    const callerType = cxReqContext.getCallerType();
    const principalId = cxReqContext.getPrincipalId();

    const shoppingCartDto = this.shoppingCartMapper.toDTO(shoppingCartDoc);

    return {
      eventType: OutboxEventType.SHOPPING_CART_CREATE,
      status: OutboxStatus.PENDING,
      eventPayload: {
        shoppingCart: shoppingCartDto,
        auditMetadata: {
          channelId,
          callerType,
          principalId,
        },
      },
    };
  }
}
