import { Injectable } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';

import { OrderPrice } from '../../../../db';

/**
 * Product-order specific quantity multiplier that respects tax inclusivity.
 * Only multiplies the catalog price (dutyFreeAmount for tax-exclusive, taxIncludedAmount for tax-inclusive).
 */
@Injectable()
export class OrderQuantityMultiplierService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(OrderQuantityMultiplierService.name);
  }

  /**
   * Multiply prices by quantity in place, respecting tax inclusivity.
   * Tax-exclusive: only multiplies dutyFreeAmount (catalog price)
   * Tax-inclusive: only multiplies taxIncludedAmount (catalog price)
   * Mutates the input prices array.
   *
   * @param prices - Array of OrderPrice to multiply (mutated in place)
   * @param quantity - Quantity multiplier (defaults to 1 if not provided)
   */
  applyQuantity(prices: OrderPrice[], quantity?: number): void {
    // Default quantity to 1 if not provided or invalid
    const qty = quantity && quantity > 0 ? quantity : 1;

    // If quantity is 1, no multiplication needed
    if (qty === 1) {
      return;
    }

    prices.forEach((price) => this.multiplyPrice(price, qty));
  }

  /**
   * Multiply a single OrderPrice by quantity in place, respecting tax inclusivity.
   * Mutates the input OrderPrice object.
   */
  private multiplyPrice(price: OrderPrice, quantity: number): void {
    const isInclusive = price.isInclusive ?? false;

    if (!price.price) {
      return;
    }

    // Multiply catalog price based on tax inclusivity
    if (isInclusive) {
      // Tax-inclusive: multiply taxIncludedAmount (catalog price)
      if (price.price.taxIncludedAmount?.value !== undefined) {
        price.price.taxIncludedAmount.value =
          price.price.taxIncludedAmount.value * quantity;
      }
    } else {
      // Tax-exclusive: multiply dutyFreeAmount (catalog price)
      if (price.price.dutyFreeAmount?.value !== undefined) {
        price.price.dutyFreeAmount.value =
          price.price.dutyFreeAmount.value * quantity;
      }
    }

    // Tax arrays will be calculated by tax engine on already-adjusted prices
    // Do not multiply tax arrays here
  }
}
