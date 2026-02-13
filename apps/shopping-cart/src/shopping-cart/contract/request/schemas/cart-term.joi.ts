import * as Joi from 'joi';

import { baseEntityFieldsJoi, quantityJoi } from '@commerce/entities';

export const cartTermJoi = baseEntityFieldsJoi.keys({
  description: Joi.string().optional(),
  name: Joi.string().optional(),
  duration: quantityJoi.optional(),
});
