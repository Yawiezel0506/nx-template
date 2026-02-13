import * as Joi from 'joi';

export const paginationQuerySchema = Joi.object({
  fields: Joi.string()
    .pattern(/^[\w,]+$/)
    .optional()
    .description('Comma-separated list of fields to include in response'),

  offset: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .optional()
    .description('Pagination offset (default: 0)'),

  limit: Joi.number()
    .integer()
    .min(1)
    .max(100)
    .default(10)
    .optional()
    .description('Maximum number of items to return (max: 100, default: 10)'),
}).unknown(false);
