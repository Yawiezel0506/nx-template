import * as Joi from 'joi';

export const productOrderEnvSchema = Joi.object({
  PORT: Joi.number().required(),
  ENV: Joi.string().required(),
  LOG_LEVEL: Joi.string().required(),
  APP_NAME: Joi.string().required(),
  LOCAL_MONGODB_URI: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  DB_URI_SECRET_NAME: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  IM2M_CACHE_TTL: Joi.number().default(3600),
  M2M_ISSUER_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  CLOUDFRONT_PUBLIC_KEY_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  PRODUCT_CATALOG_URL: Joi.string().required(),
  SEQUENCES_API_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  PRODUCT_INVENTORY_URL: Joi.string().required(),
  API_HOST: Joi.string().required(),
  API_PATH_PREFIX: Joi.string().optional(),
  EXIT_POINT_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  CUSTOMER_MNG_URL: Joi.string().required(),
  ACCOUNT_MANAGEMENT_URL: Joi.string().required(),
  RESOURCE_INVENTORY_URL: Joi.string().required(),
  SHOPPING_CART_URL: Joi.string().required(),
  TAX_GATEWAY_URL: Joi.string().when('ENV', {
    is: 'local',
    then: Joi.optional(),
    otherwise: Joi.required(),
  }),
  SKIP_TAX_CALCULATION: Joi.boolean().when('ENV', {
    is: 'local',
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  API_KEY_TABLE_NAME: Joi.string().required(),
  KINESIS_STREAM_NAME: Joi.string().required(),
  METRICS_BATCH_SIZE: Joi.number().required(),
  METRICS_FLUSH_INTERVAL_MS: Joi.number().required(),
  METRICS_MAX_QUEUE_SIZE: Joi.number().required(),
});
