import * as Joi from 'joi';

export const moneyJoi = Joi.object({
  unit: Joi.string().optional(),
  value: Joi.number().min(0).optional(),
});
