import { Injectable } from '@nestjs/common';

import { CartItem, ITEM_ACTION } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { AddItemPricingService } from './add-item-pricing.service';
import { DeleteItemPricingService } from './delete-item-pricing.service';
import { IItemPricer } from './item-pricer.interface';

/**
 * Factory for selecting the appropriate item pricing service
 * based on cart item action.
 */
@Injectable()
export class ItemPricerFactory {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly addItemPricingService: AddItemPricingService,
    private readonly deleteItemPricingService: DeleteItemPricingService,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Returns the appropriate pricing service for the cart item's action.
   * Returns null if no pricing service is available for the action.
   * could be extended in the future to support more actions of items intents, suspension, resumption etc.
   *
   * @param cartItem - Cart item to determine pricing service for
   * @returns Appropriate pricing service or null
   */
  getPricer(cartItem: CartItem): IItemPricer | null {
    switch (cartItem.action || ITEM_ACTION.ADD) {
      case ITEM_ACTION.ADD:
        return this.addItemPricingService;
      case ITEM_ACTION.DELETE:
        return this.deleteItemPricingService;
      // Future: Add more pricing services here
      // case ITEM_ACTION.MODIFY:
      //   return this.modifyItemPricingService;
      // case ITEM_ACTION.NO_CHANGE:
      //   return this.noChangeItemPricingService;
      default:
        this.logger.warn(
          `No item pricer found for action: ${cartItem.action}. Returning null.`,
          { cartItemId: cartItem.id },
        );
        return null;
    }
  }
}
