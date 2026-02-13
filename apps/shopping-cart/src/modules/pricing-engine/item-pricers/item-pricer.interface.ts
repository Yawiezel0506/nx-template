import { AuthContext } from '@commerce/auth';
import { CartItem, Customer } from '@commerce/dtos';

import { ShoppingCart } from '../../../shopping-cart/db';
import { EvaluatedPop } from '../pop-evaluation';

/**
 * Interface for item-specific pricing services.
 * Each implementation handles the complete pricing flow for a specific action type.
 */
export interface IItemPricer {
  /**
   * Prices a cart item based on its action and context.
   * Internally handles:
   * - Resolving product offering reference
   * - Fetching product offering data and prices
   * - Filtering relevant POPs
   * - Evaluating POPs with context
   *
   * @param cartItem - The cart item to price
   * @param shoppingCart - The shopping cart containing the item
   * @param customer - Customer information from the cart's related parties
   * @param authContext - Authentication context for API calls
   * @returns List of evaluated Product Offering Prices with their output characteristics
   */
  price(
    cartItem: CartItem,
    shoppingCart: ShoppingCart,
    customer: Customer | undefined,
    authContext: AuthContext,
  ): Promise<EvaluatedPop[]>;
}
