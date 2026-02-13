import * as Joi from 'joi';

import { baseEntityFieldsJoi, timePeriodJoi } from '@commerce/entities';

import { mediumCharacteristicJoi } from './medium-characteristic.joi';

export const contactMediumJoi = baseEntityFieldsJoi.keys({
  mediumType: Joi.string().required(),
  preferred: Joi.boolean().optional(),
  characteristic: mediumCharacteristicJoi.optional(),
  validFor: timePeriodJoi.optional(),
});
