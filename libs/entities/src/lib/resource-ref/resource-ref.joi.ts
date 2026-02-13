import * as Joi from 'joi';

import { baseReferenceWithReferredTypeJoi } from '../base';

export const resourceRefJoi = baseReferenceWithReferredTypeJoi.keys({
  value: Joi.string().optional(),
});
