import * as Joi from 'joi';

export const targetProductSchemaJoi = Joi.object({
  '@baseType': Joi.string().optional(),
  '@schemaLocation': Joi.string().uri().required(),
  '@type': Joi.string().required(),
});
