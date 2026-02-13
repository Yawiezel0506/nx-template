import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { PriceAlteration } from '@commerce/entities';

import { CartPrice } from '../../../shopping-cart/db';

/**
 * Shopping cart specific service that processes price alterations and calculates their impact on prices.
 * Works with CartPrice domain type.
 */
@Injectable()
export class CartAlterationProcessorService {
  /**
   * Calculates the duty-free amount for a percentage discount
   * @param basePrice - The base price to calculate discount from
   * @param percentage - The percentage discount (e.g., 15 for 15%)
   * @returns The calculated duty-free discount amount
   */
  calculatePercentageDiscount(basePrice: number, percentage: number): number {
    if (!basePrice || !percentage) return 0;
    return (basePrice * percentage) / 100;
  }

  /**
   * Converts price alterations to fixed discount amounts and applies them to the catalog price.
   * Converts percentage discounts and override alterations to fixed discount amounts.
   * Mutates the input cartPrice in place (both price and priceAlteration).
   */
  applyAlterations(cartPrice: CartPrice): void {
    if (!cartPrice.priceAlteration || cartPrice.priceAlteration.length === 0) {
      return;
    }

    // Sort alterations by priority (lower priority number = higher priority)
    const sortedAlterations = [...cartPrice.priceAlteration].sort(
      (a, b) => (a.priority || Infinity) - (b.priority || Infinity),
    );

    let currentPrice = cartPrice.price?.dutyFreeAmount?.value || 0;
    const currency = cartPrice.price?.dutyFreeAmount?.unit;

    const discountAlterations: PriceAlteration[] = [];

    for (const alteration of sortedAlterations) {
      const evaluatedAlteration = cloneDeep(alteration);

      if (alteration.priceType === 'discount') {
        // Convert percentage discount to fixed discount amount
        if (alteration.price.percentage !== undefined) {
          // Percentage discount: calculate from current price
          const discountAmount = this.calculatePercentageDiscount(
            currentPrice,
            alteration.price.percentage,
          );
          // Convert to fixed discount with calculated duty-free amount
          evaluatedAlteration.price.dutyFreeAmount = {
            unit: currency,
            value: discountAmount,
          };
          evaluatedAlteration.price.taxIncludedAmount = {
            unit: currency,
            value: discountAmount,
          };
          // Remove percentage field as it's now a fixed discount
          delete evaluatedAlteration.price.percentage;

          // Apply discount to current price for next alteration calculation
          currentPrice = Math.max(0, currentPrice - discountAmount);
        } else if (alteration.price.dutyFreeAmount?.value !== undefined) {
          // Fixed discount: already has duty-free amount, use as-is
          const discountAmount = alteration.price.dutyFreeAmount.value;
          // Apply discount to current price for next alteration calculation
          currentPrice = Math.max(0, currentPrice - discountAmount);
        } else {
          throw new InternalServerErrorException(
            'Price alteration of type discount is missing both amount and percentage',
          );
        }

        // Add to discount alterations array
        discountAlterations.push(evaluatedAlteration);
      } else if (alteration.priceType === 'override') {
        // Override: convert to fixed discount amount (difference between current and override price)
        if (alteration.price.dutyFreeAmount?.value !== undefined) {
          const overridePrice = alteration.price.dutyFreeAmount.value;
          const discountAmount = Math.max(0, currentPrice - overridePrice);

          // Convert override to discount alteration
          evaluatedAlteration.priceType = 'discount';
          evaluatedAlteration.price.dutyFreeAmount = {
            unit: currency,
            value: discountAmount,
          };
          evaluatedAlteration.price.taxIncludedAmount = {
            unit: currency,
            value: discountAmount,
          };

          // Update current price to override price for next alteration
          currentPrice = overridePrice;

          // Add to discount alterations array
          discountAlterations.push(evaluatedAlteration);
        } else {
          throw new InternalServerErrorException(
            'override price alteration is missing override amount',
          );
        }
      } else {
        throw new InternalServerErrorException(
          `Unsupported price alteration type: ${alteration.priceType}`,
        );
      }
    }

    // Update the cartPrice with the final adjusted price and converted alterations
    if (cartPrice.price) {
      cartPrice.price.dutyFreeAmount = {
        unit: currency,
        value: currentPrice,
      };
      cartPrice.price.taxIncludedAmount = {
        unit: currency,
        value: currentPrice,
      };
    }

    // Update priceAlteration with converted discount alterations
    cartPrice.priceAlteration = discountAlterations;
  }

  /**
   * Aggregates discount alterations from multiple prices
   */
  aggregateDiscountAlterations(
    priceAlterations: PriceAlteration[],
  ): PriceAlteration[] {
    const alterationMap = new Map<string, PriceAlteration>();

    priceAlterations
      .filter((alteration) => alteration.priceType === 'discount')
      .forEach((alteration) => {
        // Create a key for grouping similar alterations
        const key = this.getAlterationKey(alteration);

        const dutyFreeValue = alteration.price.dutyFreeAmount?.value || 0;
        const taxIncludedValue = alteration.price.taxIncludedAmount?.value || 0;
        const currency = alteration.price.dutyFreeAmount?.unit;

        if (alterationMap.has(key)) {
          // Aggregate with existing alteration
          const existing = alterationMap.get(key)!;

          // Sum the amounts - prices are guaranteed to exist from initialization
          if (existing.price.dutyFreeAmount?.value !== undefined) {
            existing.price.dutyFreeAmount.value += dutyFreeValue;
          }
          if (existing.price.taxIncludedAmount?.value !== undefined) {
            existing.price.taxIncludedAmount.value += taxIncludedValue;
          }
        } else {
          // Create new aggregated alteration with only the essential fields
          const aggregated: PriceAlteration = {
            priceType: alteration.priceType,
            recurringChargePeriod: alteration.recurringChargePeriod,
            applicationDuration: alteration.applicationDuration,
            unitOfMeasure: alteration.unitOfMeasure,
            price: {
              dutyFreeAmount: {
                unit: currency,
                value: dutyFreeValue,
              },
              taxIncludedAmount: {
                unit: currency,
                value: taxIncludedValue,
              },
            },
          };
          // Explicitly exclude name, description, priority from aggregation
          alterationMap.set(key, aggregated);
        }
      });

    return Array.from(alterationMap.values());
  }

  /**
   * Creates a key for grouping similar alterations
   */
  private getAlterationKey(alteration: PriceAlteration): string {
    return `${alteration.priceType || ''}#${
      alteration.recurringChargePeriod || ''
    }#${alteration.applicationDuration || Infinity}`;
  }
}
