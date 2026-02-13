import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { Product } from '@commerce/dtos';

import { CartPrice } from '../../../shopping-cart/db';

type PiProductPriceEntry = NonNullable<Product['productPrice']>[number];

/**
 * Maps a Product Instance (PI) directly to CartPrice[] for Reactivate Account.
 * Single-step equivalent of PiToProductPriceMapper + ProductPriceToCartPriceMapper.
 */
@Injectable()
export class PiToCartPriceMapper {
  mapPiToCartPrices(pi: Product): CartPrice[] {
    const sourcePrices = pi.productPrice;
    if (!sourcePrices?.length) return [];

    return sourcePrices
      .map((p) => this.mapOne(p))
      .filter((c): c is CartPrice => c != null);
  }

  private mapOne(source: PiProductPriceEntry): CartPrice | undefined {
    if (!source?.price) return undefined;

    return {
      productOfferingPrice: source.productOfferingPrice
        ? cloneDeep(source.productOfferingPrice)
        : undefined,
      name: source.name,
      priceType: source.priceType ?? '',
      description: source.description,
      price: {
        dutyFreeAmount: source.price.dutyFreeAmount
          ? cloneDeep(source.price.dutyFreeAmount)
          : undefined,
        taxIncludedAmount: source.price.taxIncludedAmount
          ? cloneDeep(source.price.taxIncludedAmount)
          : undefined,
      },
      recurringChargePeriod: source.recurringChargePeriod,
      priceAlteration: source.priceAlteration?.length
        ? cloneDeep(source.priceAlteration)
        : undefined,
    };
  }
}
