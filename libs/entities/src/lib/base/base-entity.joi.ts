import * as Joi from 'joi';

export const baseEntityFieldsJoi = Joi.object({
  '@baseType': Joi.string().optional(),
  '@schemaLocation': Joi.string().uri().optional(),
  '@type': Joi.string().optional(),
});

export const baseReferenceJoi = Joi.object({
  id: Joi.string().required(),
  href: Joi.string().uri().optional(),
  name: Joi.string().optional(),
});

export const baseReferenceWithRoleJoi = baseReferenceJoi.keys({
  role: Joi.string().optional(),
});

export const baseReferenceWithReferredTypeJoi = baseReferenceJoi.keys({
  '@baseType': Joi.string().optional(),
  '@schemaLocation': Joi.string().uri().optional(),
  '@type': Joi.string().optional(),
  '@referredType': Joi.string().optional(),
});

export const baseReferenceWithRoleAndReferredTypeJoi =
  baseReferenceWithRoleJoi.keys({
    '@baseType': Joi.string().optional(),
    '@schemaLocation': Joi.string().uri().optional(),
    '@type': Joi.string().optional(),
    '@referredType': Joi.string().optional(),
  });
