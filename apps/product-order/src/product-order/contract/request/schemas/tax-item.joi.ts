import * as Joi from 'joi';

import { baseEntityFieldsJoi, moneyJoi } from '@commerce/entities';

export const taxItemJoi = baseEntityFieldsJoi.keys({
  href: Joi.string().optional(),
  id: Joi.string().optional(),
  taxAmount: moneyJoi.optional(),
  taxCategory: Joi.string().optional(),
  taxRate: Joi.number().optional(),
  taxName: Joi.string().optional(),
});
