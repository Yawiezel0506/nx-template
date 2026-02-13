import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { ITotalizer } from '@commerce/pricing-engine';

import { CartPrice } from '../../../shopping-cart/db';

/**
 * Shopping cart specific price type totalizer.
 * Groups prices by type and aggregates amounts.
 * Alterations are already applied to itemPrice before totalization.
 */
@Injectable()
export class CartPriceTypeTotalizer implements ITotalizer<CartPrice> {
  readonly name = 'cartPriceTypeTotalizer';

  totalize(prices: CartPrice[]): CartPrice[] {
    const priceTypeMap = new Map<string, CartPrice[]>();

    // Group prices by type
    prices.forEach((price) => {
      if (!price) return;

      const key = this.buildKey(
        price.priceType,
        price.recurringChargePeriod,
        price.recurringChargePeriodLength,
      );

      if (!priceTypeMap.has(key)) {
        priceTypeMap.set(key, []);
      }
      priceTypeMap.get(key)!.push(price);
    });

    // For each price type, sum prices (alterations already applied)
    const results: CartPrice[] = [];
    for (const [, pricesForType] of priceTypeMap.entries()) {
      let totalPrice: CartPrice | null = null;

      for (const price of pricesForType) {
        // Aggregate prices by summing them up
        if (!totalPrice) {
          totalPrice = this.createInitialPrice(price);
        } else {
          totalPrice = this.aggregatePrices(totalPrice, price);
        }
      }

      if (!totalPrice) continue;

      results.push(totalPrice);
    }

    return results;
  }

  private buildKey(
    priceType?: string,
    recurringPeriod?: string,
    periodLength?: number,
  ): string {
    return `${priceType || ''}#${recurringPeriod || ''}#${periodLength || ''}`;
  }

  private createInitialPrice(price: CartPrice): CartPrice {
    const priceCopy = cloneDeep(price);
    return {
      priceType: priceCopy.priceType,
      recurringChargePeriod: priceCopy.recurringChargePeriod,
      recurringChargePeriodLength: priceCopy.recurringChargePeriodLength,
      price: {
        dutyFreeAmount: {
          unit: priceCopy.price?.dutyFreeAmount?.unit,
          value: priceCopy.price?.dutyFreeAmount?.value || 0,
        },
        taxIncludedAmount: {
          unit: priceCopy.price?.taxIncludedAmount?.unit,
          value: priceCopy.price?.taxIncludedAmount?.value || 0,
        },
      },
      // Keep priceAlteration as-is (already converted to fixed discounts in itemPrice)
      priceAlteration: priceCopy.priceAlteration
        ? [...priceCopy.priceAlteration]
        : undefined,
    };
  }

  private aggregatePrices(existing: CartPrice, incoming: CartPrice): CartPrice {
    const aggregated = cloneDeep(existing);

    if (aggregated.price && incoming.price) {
      aggregated.price = {
        dutyFreeAmount: {
          value:
            (existing.price?.dutyFreeAmount?.value || 0) +
            (incoming.price.dutyFreeAmount?.value || 0),
          unit: incoming.price.dutyFreeAmount?.unit,
        },
        taxIncludedAmount: {
          value:
            (existing.price?.taxIncludedAmount?.value || 0) +
            (incoming.price.taxIncludedAmount?.value || 0),
          unit: incoming.price.taxIncludedAmount?.unit,
        },
      };
    }

    return aggregated;
  }
}
