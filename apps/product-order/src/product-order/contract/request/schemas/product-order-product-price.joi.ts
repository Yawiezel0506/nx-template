import * as Joi from 'joi';

import { productPriceJoi } from '@commerce/entities';

import { productOrderPriceAlterationJoi } from './product-order-price-alteration.joi';
import { productOrderPriceJoi } from './product-order-price.joi';

export const productOrderProductPriceJoi = productPriceJoi
  .keys({
    price: productOrderPriceJoi.required(),
    productPriceAlteration: Joi.array()
      .items(productOrderPriceAlterationJoi)
      .optional(),
  })
  .id('productOrderProductPrice');
