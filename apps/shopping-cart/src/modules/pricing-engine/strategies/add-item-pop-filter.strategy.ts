import { Injectable } from '@nestjs/common';

import { CartItem, EnrichedProductOfferingPrice } from '@commerce/dtos';
import { CommerceLogger } from '@commerce/logger';

import { IPopFilterStrategy } from './pop-filter-strategy.interface';

/**
 * Strategy for filtering POPs when adding items to cart.
 * For ADD actions, all available POPs are considered relevant.
 */
@Injectable()
export class AddItemPopFilterStrategy implements IPopFilterStrategy {
  filter(
    cartItem: CartItem,
    pops: EnrichedProductOfferingPrice[],
    logger?: CommerceLogger,
  ): EnrichedProductOfferingPrice[] {
    logger?.debug('Using ADD item strategy - including all POPs', {
      cartItemId: cartItem.id,
      popCount: pops.length,
    });
    return pops;
  }
}
