import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { CallbackType, ExitPointInvokeRequest } from '@commerce/dtos';

import { ShoppingCartMapper } from '../contract/response';
import { ShoppingCart as ShoppingCartDomain } from '../db';

/**
 * Maps Shopping Cart Create payload to Exit Point Invoke Request format
 */
@Injectable()
export class ShoppingCartToExitPointRequestMapper {
  constructor(private readonly shoppingCartMapper: ShoppingCartMapper) {}

  /**
   * Maps a ShoppingCart (domain) to ExitPointInvokeRequest format
   * @param cart - Shopping cart payload (domain)
   * @param authContext - Request context information containing caller details
   * @returns Exit point invoke request ready to send to the exit point
   */
  map(
    cart: ShoppingCartDomain,
    authContext: AuthContext,
  ): ExitPointInvokeRequest {
    const cartDto = this.shoppingCartMapper.toDTO(cart);
    return {
      eventType: 'ShoppingCartCreateEvent',
      payload: {
        old: null,
        new: cartDto as unknown as Record<string, unknown>,
      },
      caller: {
        principalId: authContext.principalId,
        callerType: authContext.callerType,
      },
      callbackType: CallbackType.SHOPPING_CART_VALIDATION,
    };
  }
}
