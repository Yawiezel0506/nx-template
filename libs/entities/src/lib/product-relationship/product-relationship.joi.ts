import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const productRelationshipJoi = baseEntityFieldsJoi
  .keys({
    relationshipType: Joi.string().required(),
    product: Joi.link('#productRefOrValue').required(),
  })
  .id('productRelationship');
