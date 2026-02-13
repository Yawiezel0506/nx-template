import * as Joi from 'joi';

export const businessProcessorEnvSchema = Joi.object({
  DYNAMODB_TABLE_NAME: Joi.string().required(),
  LOG_LEVEL: Joi.string().optional(),
  ENV: Joi.string().optional(),
  DYNAMODB_ENDPOINT: Joi.string().optional(),
  TTL_RETENTION_DAYS: Joi.number().integer().optional(),
});
