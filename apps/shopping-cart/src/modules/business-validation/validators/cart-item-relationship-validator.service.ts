import { BadRequestException, Injectable } from '@nestjs/common';

import { CXReqContext } from '@commerce/request';
import { IRequestPayloadValidator } from '@commerce/validators';

import { CartItem, ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class CartItemRelationshipValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  async validate(
    _requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem || requestPayload.cartItem.length === 0) {
      return;
    }

    // Collect all cart item IDs (including nested items)
    const cartItemIds = this.collectCartItemIds(requestPayload.cartItem);

    // Validate all relationships
    this.validateRelationships(requestPayload.cartItem, cartItemIds);
  }

  /**
   * Recursively collect all cart item IDs from the shopping cart
   * @param cartItems - Array of cart items (can be nested)
   * @returns Set of all cart item IDs
   */
  private collectCartItemIds(cartItems: CartItem[]): Set<string> {
    const ids = new Set<string>();

    cartItems.forEach((item) => {
      if (item.id) {
        ids.add(item.id);
      }

      // Recursively collect IDs from nested cart items
      if (item.cartItem && item.cartItem.length > 0) {
        const nestedIds = this.collectCartItemIds(item.cartItem);
        nestedIds.forEach((id) => ids.add(id));
      }
    });

    return ids;
  }

  /**
   * Validate that all cart item relationships reference existing cart items
   * @param cartItems - Array of cart items (can be nested)
   * @param cartItemIds - Set of all valid cart item IDs
   */
  private validateRelationships(
    cartItems: CartItem[],
    cartItemIds: Set<string>,
  ): void {
    cartItems.forEach((item) => {
      // Validate relationships for current item
      if (item.cartItemRelationship && item.cartItemRelationship.length > 0) {
        item.cartItemRelationship.forEach((relationship) => {
          if (relationship.id) {
            if (!cartItemIds.has(relationship.id)) {
              throw new BadRequestException(
                `Cart item relationship references non-existent cart item ID: '${relationship.id}'`,
              );
            }
          }
        });
      }

      // Recursively validate relationships in nested cart items
      if (item.cartItem && item.cartItem.length > 0) {
        this.validateRelationships(item.cartItem, cartItemIds);
      }
    });
  }
}
