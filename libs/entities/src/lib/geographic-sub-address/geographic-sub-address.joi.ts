import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const geographicSubAddressJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().required(),
  href: Joi.string().uri().required(),
  name: Joi.string().required(),
  '@referredType': Joi.string().required(),
  buildingName: Joi.string().optional(),
  levelNumber: Joi.string().optional(),
  levelType: Joi.string().optional(),
  privateStreetName: Joi.string().optional(),
  privateStreetNumber: Joi.string().optional(),
  subAddressType: Joi.string().optional(),
  subUnitNumber: Joi.string().optional(),
  subUnitType: Joi.string().optional(),
});
