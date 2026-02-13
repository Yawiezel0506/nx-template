import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { IPricingMapper } from '@commerce/pricing-engine';

import { CartPrice } from '../../../shopping-cart/db';

/**
 * Mapper that deep copies CartPrice[] from productPrice to itemPrice.
 * This ensures itemPrice is an independent copy that can be mutated
 * without affecting productPrice.
 */
@Injectable()
export class ProductPriceToItemPriceMapper implements IPricingMapper<
  CartPrice,
  CartPrice
> {
  mapOne(cartPrice: CartPrice): CartPrice | undefined {
    if (!cartPrice) return undefined;

    // Deep copy to ensure independence from productPrice
    return cloneDeep(cartPrice);
  }

  mapMany(prices: CartPrice[]): CartPrice[] {
    if (!prices || prices.length === 0) return [];

    return prices
      .map((price) => this.mapOne(price))
      .filter((p): p is CartPrice => p !== undefined);
  }
}
