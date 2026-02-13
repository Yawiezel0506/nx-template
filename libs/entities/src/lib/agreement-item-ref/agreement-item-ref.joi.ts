import * as Joi from 'joi';

import { baseReferenceWithReferredTypeJoi } from '../base';

export const agreementItemRefJoi = baseReferenceWithReferredTypeJoi.keys({
  agreementItemId: Joi.string().optional(),
});
