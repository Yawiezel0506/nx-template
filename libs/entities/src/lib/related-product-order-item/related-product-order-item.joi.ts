import * as Joi from 'joi';

import { baseEntityFieldsJoi } from '../base';

export const relatedProductOrderItemJoi = baseEntityFieldsJoi.keys({
  orderItemAction: Joi.string().optional(),
  orderItemId: Joi.string().required(),
  productOrderHref: Joi.string().uri().optional(),
  productOrderId: Joi.string().required(),
  role: Joi.string().optional(),
  '@referredType': Joi.string().optional(),
});
