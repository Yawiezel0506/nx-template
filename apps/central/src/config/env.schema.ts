import * as Joi from 'joi';

export const centralEnvSchema = Joi.object({
  PORT: Joi.number().required(),
  ENV: Joi.string().required(),
  LOG_LEVEL: Joi.string().required(),
  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.number().integer().required(),
  DYNAMODB_TABLE_NAME: Joi.string().required(),
  DYNAMODB_ENDPOINT: Joi.string().optional(),
  API_KEY_TABLE_NAME: Joi.string().required(),
  CLOUDFRONT_PUBLIC_KEY_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
});
