import * as Joi from 'joi';

import { productRefOrValueJoi } from '@commerce/entities';

import { productOrderProductPriceJoi } from './product-order-product-price.joi';

/**
 * Product-order specific ProductRefOrValue schema that extends the base schema
 * and overrides productPrice to use productOrderProductPriceJoi which supports tax extension.
 */
export const productOrderProductRefOrValueJoi = productRefOrValueJoi
  .keys({
    productPrice: Joi.array().items(productOrderProductPriceJoi).optional(), // Override: Uses productOrderProductPriceJoi with tax support
    product: Joi.array()
      .items(Joi.link('#productOrderProductRefOrValue'))
      .optional(), // Override: Self-reference uses productOrderProductRefOrValue
  })
  .id('productOrderProductRefOrValue');
