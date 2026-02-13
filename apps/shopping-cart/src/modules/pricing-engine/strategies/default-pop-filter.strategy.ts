import { Injectable } from '@nestjs/common';

import { CartItem, EnrichedProductOfferingPrice } from '@commerce/dtos';
import { CommerceLogger } from '@commerce/logger';

import { IPopFilterStrategy } from './pop-filter-strategy.interface';

/**
 * Default/fallback strategy for filtering POPs.
 * Returns empty array when no specific strategy matches.
 */
@Injectable()
export class DefaultPopFilterStrategy implements IPopFilterStrategy {
  filter(
    cartItem: CartItem,
    pops: EnrichedProductOfferingPrice[],
    logger?: CommerceLogger,
  ): EnrichedProductOfferingPrice[] {
    logger?.warn('Using default POP filter strategy - returning empty list', {
      cartItemId: cartItem.id,
      cartItemAction: cartItem.action,
    });
    return [];
  }
}
