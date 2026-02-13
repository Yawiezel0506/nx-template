import * as Joi from 'joi';

import { baseReferenceWithRoleAndReferredTypeJoi } from '../base';

export const relatedPartyJoi = baseReferenceWithRoleAndReferredTypeJoi.keys({
  '@referredType': Joi.string().required(),
});
