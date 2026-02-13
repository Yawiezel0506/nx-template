import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '@commerce/entities';

export const productOrderItemRelationshipJoi = baseEntityFieldsJoi.keys({
  id: Joi.string().required(),
  relationshipType: Joi.string().required(),
});
