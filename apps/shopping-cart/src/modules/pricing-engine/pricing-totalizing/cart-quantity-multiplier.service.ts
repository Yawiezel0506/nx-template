import { Injectable } from '@nestjs/common';

import { CartPrice } from '../../../shopping-cart/db';

/**
 * Shopping cart specific quantity multiplier.
 * Multiplies both dutyFreeAmount and taxIncludedAmount by quantity.
 * Works with CartPrice domain type.
 * Mutates the input prices array in place.
 */
@Injectable()
export class CartQuantityMultiplierService {
  /**
   * Multiply all prices by the given quantity in place.
   * Mutates the input prices array.
   *
   * @param prices - Array of CartPrice to multiply (mutated in place)
   * @param quantity - Quantity multiplier (defaults to 1 if not provided)
   *
   * @example
   * Input: price = $100, quantity = 3
   * Output: price = $300 (mutated in place)
   *
   * Note: Each price alteration is also multiplied by quantity
   */
  applyQuantity(prices: CartPrice[], quantity?: number): void {
    // Default quantity to 1 if not provided or invalid
    const qty = quantity && quantity > 0 ? quantity : 1;

    // If quantity is 1, no multiplication needed
    if (qty === 1) {
      return;
    }

    prices.forEach((price) => this.multiplyPrice(price, qty));
  }

  /**
   * Multiply a single price by quantity in place.
   * Mutates the input CartPrice object.
   */
  private multiplyPrice(price: CartPrice, quantity: number): void {
    // Multiply main price amounts
    if (price.price) {
      if (price.price.dutyFreeAmount?.value !== undefined) {
        price.price.dutyFreeAmount.value =
          price.price.dutyFreeAmount.value * quantity;
      }
      if (price.price.taxIncludedAmount?.value !== undefined) {
        price.price.taxIncludedAmount.value =
          price.price.taxIncludedAmount.value * quantity;
      }
    }

    // Multiply price alterations (discounts, fees, etc.)
    if (price.priceAlteration && Array.isArray(price.priceAlteration)) {
      price.priceAlteration.forEach((alteration) => {
        if (alteration.price) {
          if (alteration.price.dutyFreeAmount?.value !== undefined) {
            alteration.price.dutyFreeAmount.value =
              alteration.price.dutyFreeAmount.value * quantity;
          }
          if (alteration.price.taxIncludedAmount?.value !== undefined) {
            alteration.price.taxIncludedAmount.value =
              alteration.price.taxIncludedAmount.value * quantity;
          }
        }
      });
    }
  }
}
