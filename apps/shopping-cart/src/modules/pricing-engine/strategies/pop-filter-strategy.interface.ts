import { CartItem, EnrichedProductOfferingPrice } from '@commerce/dtos';
import { CommerceLogger } from '@commerce/logger';

/**
 * Strategy interface for filtering relevant Product Offering Prices
 * based on cart item context and business rules.
 */
export interface IPopFilterStrategy {
  /**
   * Filters the list of POPs based on the strategy's business logic
   * @param cartItem - The cart item being processed
   * @param pops - All available Product Offering Prices for the item
   * @param logger - Logger instance for debugging and tracking
   * @returns Filtered list of relevant POPs
   */
  filter(
    cartItem: CartItem,
    pops: EnrichedProductOfferingPrice[],
    logger?: CommerceLogger,
  ): EnrichedProductOfferingPrice[];
}
