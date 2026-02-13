import * as Joi from 'joi';

export const metricsProcessorEnvSchema = Joi.object({
  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.number().integer().required(),
  KINESIS_STREAM_NAME: Joi.string().required(),
  ENV: Joi.string().optional(),
  LOG_LEVEL: Joi.string().optional(),
});
