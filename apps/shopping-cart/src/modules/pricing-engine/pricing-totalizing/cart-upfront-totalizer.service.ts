import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { ITotalizer } from '@commerce/pricing-engine';

import { CartPrice } from '../../../shopping-cart/db';

/**
 * Shopping cart specific upfront totalizer.
 * Aggregates upfront and subscription prices.
 * Alterations are already applied to itemPrice before totalization.
 */
@Injectable()
export class CartUpfrontTotalizer implements ITotalizer<CartPrice> {
  readonly name = 'cartUpfrontTotalizer';

  totalize(prices: CartPrice[]): CartPrice[] {
    // Filter prices with priceType "upfront" or "subscription"
    const upfrontAndSubscriptionPrices = prices.filter(
      (price) =>
        price &&
        (price.priceType === 'upfront' || price.priceType === 'subscription'),
    );

    // Return empty array if no matching prices
    if (upfrontAndSubscriptionPrices.length === 0) {
      return [];
    }

    // Sum all prices (alterations already applied in itemPrice)
    let totalPrice: CartPrice | null = null;

    upfrontAndSubscriptionPrices.forEach((price) => {
      if (!totalPrice) {
        totalPrice = this.createInitialPrice(price);
      } else {
        totalPrice = this.aggregatePrices(totalPrice, price);
      }
    });

    if (!totalPrice) {
      return [];
    }

    return [totalPrice];
  }

  private createInitialPrice(price: CartPrice): CartPrice {
    const priceCopy = cloneDeep(price);
    return {
      '@type': 'UpfrontTotalPrice',
      priceType: 'upfront',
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
