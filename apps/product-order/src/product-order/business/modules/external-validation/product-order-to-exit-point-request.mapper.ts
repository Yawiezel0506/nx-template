import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { CallbackType, ExitPointInvokeRequest } from '@commerce/dtos';

import { ProductOrderMapper } from '../../../contract/response';
import { ProductOrder as ProductOrderDomain } from '../../../db';

@Injectable()
export class ProductOrderToExitPointRequestMapper {
  constructor(private readonly productOrderMapper: ProductOrderMapper) {}

  /**
   * Maps a ProductOrder (domain) to ExitPointInvokeRequest format
   * @param order - Product order payload (domain)
   * @param authContext - Request context information containing caller details
   * @returns Exit point invoke request ready to send to the exit point
   */
  map(
    order: ProductOrderDomain,
    authContext: AuthContext,
  ): ExitPointInvokeRequest {
    const orderDto = this.productOrderMapper.toDTO(order);
    return {
      eventType: 'ProductOrderCreateEvent',
      payload: {
        old: null,
        new: orderDto as unknown as Record<string, unknown>,
      },
      caller: {
        principalId: authContext.principalId,
        callerType: authContext.callerType,
      },
      callbackType: CallbackType.PRODUCT_ORDER_VALIDATION,
    };
  }
}
