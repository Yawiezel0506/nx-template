import * as Joi from 'joi';

export const taskStateTypeJoi = Joi.string().valid(
  'acknowledged',
  'terminatedWithError',
  'inProgress',
  'done',
);
