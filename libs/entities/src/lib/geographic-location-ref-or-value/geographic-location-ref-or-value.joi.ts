import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const geographicLocationRefOrValueJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().required(),
  href: Joi.string().uri().required(),
  name: Joi.string().required(),
  role: Joi.string().optional(),
  '@referredType': Joi.string().required(),
});
