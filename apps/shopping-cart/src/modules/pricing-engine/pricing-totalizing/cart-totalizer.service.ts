import { Injectable } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { TotalizersManager } from '@commerce/pricing-engine';

import { CartPriceTypeTotalizer } from './cart-price-type-totalizer.service';
import { CartUpfrontTotalizer } from './cart-upfront-totalizer.service';
import { CartPrice } from '../../../shopping-cart/db';

/**
 * Cart Totalizer Service - manages Totalization for shopping cart
 * This is a singleton service that registers totalizers once during initialization
 * and provides methods for item and cart level totalization
 */
@Injectable()
export class CartTotalizerService {
  private readonly logger: CommerceLogger;
  private readonly itemTotalizerManager: TotalizersManager<CartPrice>;
  private readonly cartTotalizerManager: TotalizersManager<CartPrice>;

  constructor(
    private readonly cartPriceTypeTotalizer: CartPriceTypeTotalizer,
    private readonly cartUpfrontTotalizer: CartUpfrontTotalizer,
  ) {
    this.logger = createLogger(this.constructor.name);

    // Initialize and register totalizers once
    this.itemTotalizerManager = new TotalizersManager<CartPrice>();
    this.cartTotalizerManager = new TotalizersManager<CartPrice>();

    this.registerTotalizers();
  }

  /**
   * Register all totalizers for cart pricing
   * This happens once during service initialization
   *
   * Each totalizer runs INDEPENDENTLY on the same input prices and produces
   * its own dimension of totals. Results are combined into a single array.
   *
   * Example:
   * - CartPriceTypeTotalizer produces: [Total OneTime: $X, Total Recurring: $Y]
   * - ManufacturerTotalizer produces: [Total Apple: $A, Total Samsung: $B]
   * Combined result: [Total OneTime, Total Recurring, Total Apple, Total Samsung]
   *
   * Core totalizers + any tenant-specific extensions can be added here
   */
  private registerTotalizers(): void {
    // Register core totalizers for item level
    this.itemTotalizerManager.register(this.cartPriceTypeTotalizer);
    this.itemTotalizerManager.register(this.cartUpfrontTotalizer);

    // Register core totalizers for cart level
    this.cartTotalizerManager.register(this.cartPriceTypeTotalizer);
    this.cartTotalizerManager.register(this.cartUpfrontTotalizer);

    this.logger.info('Cart totalizers registered successfully');
  }

  /**
   * Calculate total prices for a cart item
   * Each registered totalizer runs independently and produces its own totals
   * Results are combined into a single array with multiple dimensions
   */
  totalizeItem(itemPrices: CartPrice[]): CartPrice[] {
    return this.itemTotalizerManager.totalize(itemPrices);
  }

  /**
   * Calculate total prices for the entire cart
   * Each registered totalizer runs independently and produces its own totals
   * Results are combined into a single array with multiple dimensions
   */
  totalizeCart(cartPrices: CartPrice[]): CartPrice[] {
    return this.cartTotalizerManager.totalize(cartPrices);
  }
}
