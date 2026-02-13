import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '@commerce/entities';

import { taskStateTypeJoi } from './schemas/enums.joi';
import { productOrderRefJoi } from './schemas/references.joi';

const baseCancelProductOrderJoi = baseEntityFieldsJoi.keys({
  cancellationReason: Joi.string().optional(),
  requestedCancellationDate: Joi.string().isoDate().optional(),
  productOrder: productOrderRefJoi.required(),
});

export const cancelProductOrderJoi = baseCancelProductOrderJoi
  .keys({
    id: Joi.string().optional(),
    href: Joi.string().uri().optional(),
    effectiveCancellationDate: Joi.string().isoDate().optional(),
    state: taskStateTypeJoi.optional(),
  })
  .unknown(false);

export const cancelProductOrderCreateJoi = baseCancelProductOrderJoi
  .keys({
    href: Joi.string().uri().forbidden(),
  })
  .unknown(false);
