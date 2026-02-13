import * as Joi from 'joi';

export const fieldsQuerySchema = Joi.object({
  fields: Joi.string()
    .pattern(/^[\w,]+$/)
    .optional()
    .description('Comma-separated list of fields to include in response'),
}).unknown(false);
