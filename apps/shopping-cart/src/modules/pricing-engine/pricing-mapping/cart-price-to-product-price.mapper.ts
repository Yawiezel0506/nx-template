import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { ProductPrice } from '@commerce/dtos';
import { IPricingMapper } from '@commerce/pricing-engine';

import { CartPrice } from '../../../shopping-cart/db';

@Injectable()
export class CartPriceToProductPriceMapper implements IPricingMapper<
  CartPrice,
  ProductPrice
> {
  mapOne(cartPrice: CartPrice): ProductPrice | undefined {
    if (!cartPrice) return;
    const productPrice = new ProductPrice();
    productPrice.productOfferingPrice = cartPrice.productOfferingPrice;
    if (cartPrice.priceType) {
      productPrice.priceType = cartPrice.priceType;
    }
    if (cartPrice.name) {
      productPrice.name = cartPrice.name;
    }
    if (cartPrice.description) {
      productPrice.description = cartPrice.description;
    }
    if (cartPrice.price) {
      productPrice.price = cloneDeep(cartPrice.price);
    }
    if (cartPrice.recurringChargePeriod) {
      productPrice.recurringChargePeriod = cartPrice.recurringChargePeriod;
    }
    if (cartPrice.priceAlteration) {
      productPrice.productPriceAlteration = cloneDeep(
        cartPrice.priceAlteration,
      );
    }
    return productPrice;
  }

  mapMany(prices: CartPrice[]): ProductPrice[] {
    if (!prices || prices.length === 0) return [];
    const productPrices = [];
    for (const price of prices) {
      const productPrice = this.mapOne(price);
      if (productPrice) {
        productPrices.push(productPrice);
      }
    }
    return productPrices;
  }
}
