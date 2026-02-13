import * as Joi from 'joi';

import { priceJoi } from '@commerce/entities';

import { taxItemJoi } from './tax-item.joi';

export const productOrderPriceJoi = priceJoi.keys({
  tax: Joi.array().items(taxItemJoi).optional(),
});
