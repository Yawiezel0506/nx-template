import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const characteristicJoi = baseEntityFieldsJoi.keys({
  name: Joi.string().required(),
  valueType: Joi.string().optional(),
  value: Joi.alternatives()
    .try(Joi.string(), Joi.number(), Joi.boolean(), Joi.array(), Joi.object())
    .required(),
});
