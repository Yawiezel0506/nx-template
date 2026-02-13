import { Injectable } from '@nestjs/common';

import { CartItem, ITEM_ACTION } from '@commerce/dtos';

import { AddItemPopFilterStrategy } from './add-item-pop-filter.strategy';
import { DefaultPopFilterStrategy } from './default-pop-filter.strategy';
import { DeleteItemPopFilterStrategy } from './delete-item-pop-filter.strategy';
import { IPopFilterStrategy } from './pop-filter-strategy.interface';

/**
 * Factory for creating appropriate POP filter strategy based on cart item context.
 * Implements the Factory pattern to encapsulate strategy selection logic.
 */
@Injectable()
export class PopFilterStrategyFactory {
  constructor(
    private readonly addItemStrategy: AddItemPopFilterStrategy,
    private readonly deleteItemStrategy: DeleteItemPopFilterStrategy,
    private readonly defaultStrategy: DefaultPopFilterStrategy,
  ) {}

  /**
   * Returns the appropriate filter strategy for the given cart item.
   * Extensible - add new strategies here as needed.
   * @param cartItem - Cart item to determine strategy for
   * @returns Appropriate strategy instance
   */
  getStrategy(cartItem: CartItem): IPopFilterStrategy {
    switch (cartItem.action) {
      case ITEM_ACTION.ADD:
        return this.addItemStrategy;
      case ITEM_ACTION.DELETE:
        return this.deleteItemStrategy;
      // Future: Add more strategies here
      // case ITEM_ACTION.MODIFY:
      //   return this.modifyItemStrategy;
      // case ITEM_ACTION.NO_CHANGE:
      //   return this.noChangeItemStrategy;
      default:
        return this.defaultStrategy;
    }
  }
}
