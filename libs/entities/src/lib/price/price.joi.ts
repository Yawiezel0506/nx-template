import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';
import { moneyJoi } from '../money';

export const priceJoi = baseEntityFieldsJoi.keys({
  percentage: Joi.number().optional(),
  taxRate: Joi.number().optional(),
  dutyFreeAmount: moneyJoi.optional(),
  taxIncludedAmount: moneyJoi.optional(),
});
