import * as Joi from 'joi';

import { baseReferenceWithReferredTypeJoi } from '../base';
import { targetProductSchemaJoi } from '../target-product-schema';

export const productSpecificationRefJoi = baseReferenceWithReferredTypeJoi.keys(
  {
    version: Joi.string().optional(),
    targetProductSchema: targetProductSchemaJoi.optional(),
  },
);
