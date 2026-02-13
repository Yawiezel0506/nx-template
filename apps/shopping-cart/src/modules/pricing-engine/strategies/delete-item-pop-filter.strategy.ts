import { Injectable } from '@nestjs/common';

import {
  CartItem,
  Constraint,
  EnrichedProductOfferingPrice,
} from '@commerce/dtos';
import { CommerceLogger } from '@commerce/logger';

import { IPopFilterStrategy } from './pop-filter-strategy.interface';
import { ConstraintType } from '../pop-evaluation/price-constraint/parsed-constraint';

/**
 * Strategy for filtering POPs when deleting items from cart.
 * For DELETE actions, only POPs with early termination constraints are relevant.
 */
@Injectable()
export class DeleteItemPopFilterStrategy implements IPopFilterStrategy {
  filter(
    cartItem: CartItem,
    pops: EnrichedProductOfferingPrice[],
    logger?: CommerceLogger,
  ): EnrichedProductOfferingPrice[] {
    const filteredPops = pops.filter((pop) =>
      (pop.constraint || []).some((c: Constraint) =>
        [ConstraintType.EARLY_TERMINATION_CONSTRAINT].includes(
          (c['@type'] || ConstraintType.GENERIC_CONSTRAINT) as ConstraintType,
        ),
      ),
    );

    logger?.debug(
      'Using DELETE item strategy - filtering for early termination constraints',
      {
        cartItemId: cartItem.id,
        totalPops: pops.length,
        filteredPops: filteredPops.length,
      },
    );

    return filteredPops;
  }
}
