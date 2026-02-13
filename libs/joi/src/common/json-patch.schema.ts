import * as Joi from 'joi';

/**
 * Joi schema for validating JSON Patch (RFC 6902) format.
 * This schema validates the structure of JSON Patch operations.
 * For operation-specific validation (e.g., required 'value' for 'add' operations),
 * fast-json-patch.validate() is used as it provides comprehensive RFC 6902 validation.
 */
export const jsonPatchSchema = Joi.array()
  .items(
    Joi.object({
      op: Joi.string()
        .valid('add', 'remove', 'replace', 'move', 'copy', 'test')
        .required(),
      path: Joi.string().required(),
      value: Joi.any().when('op', {
        is: Joi.string().valid('add', 'replace', 'test'),
        then: Joi.required(),
        otherwise: Joi.optional(),
      }),
      from: Joi.string().when('op', {
        is: Joi.string().valid('move', 'copy'),
        then: Joi.required(),
        otherwise: Joi.optional(),
      }),
    }).unknown(false),
  )
  .min(1)
  .required();
