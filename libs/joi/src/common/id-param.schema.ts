import * as Joi from 'joi';

export const idParamSchema = Joi.object({
  id: Joi.string().required().min(1).description('Resource identifier'),
}).unknown(false);
