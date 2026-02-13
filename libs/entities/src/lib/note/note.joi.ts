import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const noteJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().optional(),
  author: Joi.string().optional(),
  date: Joi.string().isoDate().optional(),
  text: Joi.string().optional(),
});
