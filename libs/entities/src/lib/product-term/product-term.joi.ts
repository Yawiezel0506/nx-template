import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';
import { quantityJoi } from '../quantity';
import { timePeriodJoi } from '../time-period';

export const productTermJoi = baseEntityFieldsJoi.keys({
  description: Joi.string().optional(),
  name: Joi.string().optional(),
  duration: quantityJoi.optional(),
  validFor: timePeriodJoi.optional(),
});
