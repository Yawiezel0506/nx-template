import { priceAlterationJoi } from '@commerce/entities';

import { productOrderPriceJoi } from './product-order-price.joi';

export const productOrderPriceAlterationJoi = priceAlterationJoi.keys({
  price: productOrderPriceJoi.required(),
});
