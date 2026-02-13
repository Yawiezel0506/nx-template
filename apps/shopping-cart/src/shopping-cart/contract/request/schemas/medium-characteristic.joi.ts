import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '@commerce/entities';

export const mediumCharacteristicJoi = baseEntityFieldsJoi.keys({
  city: Joi.string().optional(),
  contactType: Joi.string().optional(),
  country: Joi.string().optional(),
  emailAddress: Joi.string().email().optional(),
  faxNumber: Joi.string().optional(),
  phoneNumber: Joi.string().optional(),
  postCode: Joi.string().optional(),
  socialNetworkId: Joi.string().optional(),
  stateOrProvince: Joi.string().optional(),
  street1: Joi.string().optional(),
  street2: Joi.string().optional(),
});
