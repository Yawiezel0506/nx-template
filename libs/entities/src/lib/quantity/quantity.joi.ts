import * as Joi from 'joi';

export const quantityJoi = Joi.object({
  amount: Joi.number().optional(),
  units: Joi.string().optional(),
});
