import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { IPricingMapper } from '@commerce/pricing-engine';

import { OrderPrice } from '../../../../db';
import { ProductOrderProductPrice } from '../../../../db/schemas/product-order-product-price.schema';

@Injectable()
export class ProductPriceToOrderPriceMapper implements IPricingMapper<
  ProductOrderProductPrice,
  OrderPrice
> {
  mapOne(productPrice: ProductOrderProductPrice): OrderPrice | undefined {
    if (!productPrice) return undefined;

    const orderPrice: OrderPrice = {
      priceType: productPrice.priceType,
    };

    if (productPrice.description) {
      orderPrice.description = productPrice.description;
    }
    if (productPrice.name) {
      orderPrice.name = productPrice.name;
    }
    if (productPrice.recurringChargePeriod) {
      orderPrice.recurringChargePeriod = productPrice.recurringChargePeriod;
    }
    if (productPrice.unitOfMeasure) {
      orderPrice.unitOfMeasure = productPrice.unitOfMeasure;
    }
    if (productPrice.price) {
      orderPrice.price = cloneDeep(productPrice.price);
    }
    if (productPrice.productPriceAlteration) {
      orderPrice.priceAlteration = cloneDeep(
        productPrice.productPriceAlteration,
      );
    }
    if (productPrice.productOfferingPrice) {
      orderPrice.productOfferingPrice = productPrice.productOfferingPrice;
    }
    if (productPrice['@baseType']) {
      orderPrice['@baseType'] = productPrice['@baseType'];
    }
    if (productPrice['@schemaLocation']) {
      orderPrice['@schemaLocation'] = productPrice['@schemaLocation'];
    }
    if (productPrice['@type']) {
      orderPrice['@type'] = productPrice['@type'];
    }

    return orderPrice;
  }

  mapMany(productPrices: ProductOrderProductPrice[]): OrderPrice[] {
    if (!productPrices || productPrices.length === 0) return [];

    const orderPrices: OrderPrice[] = [];
    productPrices.forEach((productPrice) => {
      const orderPrice = this.mapOne(productPrice);
      if (orderPrice) {
        orderPrices.push(orderPrice);
      }
    });
    return orderPrices;
  }
}
