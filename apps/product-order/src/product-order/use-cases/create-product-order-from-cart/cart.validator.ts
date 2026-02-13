import { BadRequestException, Injectable } from '@nestjs/common';

import { CartItem, ShoppingCart } from '@commerce/dtos';

/**
 * Validates a shopping cart (items present, not expired) before creating a product order from it.
 */
@Injectable()
export class CartValidator {
  /**
   * Validates cart has at least one item and is not expired.
   * @param cart - Shopping cart to validate
   * @returns The same cart typed with cartItem array (throws if invalid)
   * @throws BadRequestException if cart has no items or is expired
   */
  validate(cart: ShoppingCart): ShoppingCart & { cartItem: CartItem[] } {
    const validatedCart = this.validateCartItems(cart);
    this.validateCartExpiration(validatedCart);
    return validatedCart;
  }

  private validateCartItems(
    cart: ShoppingCart,
  ): ShoppingCart & { cartItem: CartItem[] } {
    const items = cart.cartItem;
    if (!items || items.length === 0) {
      throw new BadRequestException('At least one cart item is required');
    }
    return { ...cart, cartItem: items };
  }

  private validateCartExpiration(cart: ShoppingCart) {
    const end = cart.validFor?.endDateTime;
    if (!!end && new Date() > new Date(end)) {
      throw new BadRequestException(
        `Shopping cart ${cart.id} has been already expired`,
      );
    }
  }
}
