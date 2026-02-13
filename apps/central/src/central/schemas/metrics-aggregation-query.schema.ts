import * as Joi from 'joi';

export const metricsAggregationQuerySchema = Joi.object({
  app: Joi.string().optional().description('Application name filter'),
  target: Joi.string().optional().description('Target service filter'),
  resource: Joi.string()
    .optional()
    .description('Resource route template filter'),
  method: Joi.string()
    .optional()
    .uppercase()
    .valid('GET', 'POST', 'PUT', 'PATCH', 'DELETE')
    .description('HTTP method filter'),
  minutes: Joi.number()
    .integer()
    .min(1)
    .max(15)
    .required()
    .description('Number of minutes to look back from current time (1-15)'),
}).unknown(false);
