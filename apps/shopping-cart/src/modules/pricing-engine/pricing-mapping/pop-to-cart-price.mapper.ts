import { Injectable } from '@nestjs/common';

import {
  EnrichedProductOfferingPrice,
  ProductOfferingPrice,
} from '@commerce/dtos';
import { IPricingMapper } from '@commerce/pricing-engine';

import { PopAlterationToCartAlterationMapper } from './pop-alteration-to-cart-alteration.mapper';
import { CartPrice } from '../../../shopping-cart/db';

@Injectable()
export class PopToCartPriceMapper implements IPricingMapper<
  ProductOfferingPrice | EnrichedProductOfferingPrice,
  CartPrice
> {
  constructor(
    private readonly popAlterationToCartAlterationMapper: PopAlterationToCartAlterationMapper,
  ) {}

  mapOne(
    productOfferingPrice: ProductOfferingPrice | EnrichedProductOfferingPrice,
  ): CartPrice | undefined {
    if (!productOfferingPrice) return;

    const cartPrice: CartPrice = {
      productOfferingPrice: {
        id: productOfferingPrice.id,
        href: productOfferingPrice.href,
        name: productOfferingPrice.name,
        '@type': 'ProductOfferingPriceRef',
        '@referredType': 'ProductOfferingPriceRef',
      },
      name: productOfferingPrice.name,
      priceType: productOfferingPrice.priceType!,
      description: productOfferingPrice.description,
      price: {
        dutyFreeAmount: {
          unit: productOfferingPrice.price?.unit,
          value: productOfferingPrice.price?.value,
        },
        taxIncludedAmount: {
          unit: productOfferingPrice.price?.unit,
          value: productOfferingPrice.price?.value,
        },
      },
      recurringChargePeriod: productOfferingPrice.recurringChargePeriodType,
      recurringChargePeriodLength:
        productOfferingPrice.recurringChargePeriodLength,
      priceAlteration: this.popAlterationToCartAlterationMapper.mapMany(
        productOfferingPrice.priceAlteration || [],
      ),
    };

    return cartPrice;
  }

  mapMany(
    productOfferingPrices:
      | ProductOfferingPrice[]
      | EnrichedProductOfferingPrice[],
  ): CartPrice[] {
    if (!productOfferingPrices || productOfferingPrices.length === 0) return [];
    const cartPrices: CartPrice[] = [];
    for (const pop of productOfferingPrices) {
      const cartPrice = this.mapOne(pop);
      if (cartPrice) {
        cartPrices.push(cartPrice);
      }
    }
    return cartPrices;
  }
}
