import { BadRequestException, Injectable } from '@nestjs/common';

import { CXReqContext } from '@commerce/request';
import { IRequestPayloadValidator } from '@commerce/validators';

import { ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class CartItemDuplicateIdValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  async validate(
    _requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem || requestPayload.cartItem.length === 0) {
      return;
    }

    const cartItemIds = new Set<string>();
    requestPayload.cartItem.forEach((item) => {
      if (!item.id) {
        return;
      }

      if (cartItemIds.has(item.id)) {
        throw new BadRequestException(
          `Duplicate cart item ID: '${item.id}'. Each cart item must have a unique ID.`,
        );
      }
      cartItemIds.add(item.id);
    });
  }
}
