import * as Joi from 'joi';

import { baseEntityFieldsJoi, baseReferenceWithReferredTypeJoi } from '../base';
import { billingAccountRefJoi } from '../billing-account-ref';
import { priceJoi } from '../price';
import { priceAlterationJoi } from '../price-alteration';

export const productPriceJoi = baseEntityFieldsJoi
  .keys({
    description: Joi.string().optional(),
    name: Joi.string().optional(),
    priceType: Joi.string().required(),
    recurringChargePeriod: Joi.string().optional(),
    unitOfMeasure: Joi.string().optional(),
    billingAccount: billingAccountRefJoi.optional(),
    price: priceJoi.required(),
    productOfferingPrice: baseReferenceWithReferredTypeJoi.optional(),
    productPriceAlteration: Joi.array().items(priceAlterationJoi).optional(),
  })
  .id('productPrice');
