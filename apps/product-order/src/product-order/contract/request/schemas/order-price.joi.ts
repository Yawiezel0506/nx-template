import * as Joi from 'joi';

import {
  baseEntityFieldsJoi,
  billingAccountRefJoi,
  priceAlterationJoi,
  priceJoi,
  productOfferingPriceRefJoi,
} from '@commerce/entities';

export const orderPriceJoi = baseEntityFieldsJoi.keys({
  description: Joi.string().optional(),
  name: Joi.string().optional(),
  priceType: Joi.string().required(),
  recurringChargePeriod: Joi.string().optional(),
  recurringChargePeriodLength: Joi.number().optional(),
  unitOfMeasure: Joi.string().optional(),
  billingAccount: billingAccountRefJoi.optional(),
  price: priceJoi.optional(),
  priceAlteration: Joi.array().items(priceAlterationJoi).optional(),
  productOfferingPrice: productOfferingPriceRefJoi.optional(),
});
