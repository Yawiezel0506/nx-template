import * as Joi from 'joi';

import { baseEntityFieldsJoi, baseReferenceWithReferredTypeJoi } from '../base';
import { priceJoi } from '../price';

export const priceAlterationJoi = baseEntityFieldsJoi.keys({
  applicationDuration: Joi.number().integer().optional(),
  description: Joi.string().optional(),
  name: Joi.string().optional(),
  priceType: Joi.string().required(),
  priority: Joi.number().integer().optional(),
  recurringChargePeriod: Joi.string().optional(),
  unitOfMeasure: Joi.string().optional(),
  price: priceJoi.required(),
  productOfferingPrice: baseReferenceWithReferredTypeJoi.optional(),
});
