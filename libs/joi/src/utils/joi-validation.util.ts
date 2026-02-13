import { BadRequestException } from '@nestjs/common';

import * as Joi from 'joi';

export interface ValidationErrorDetail {
  field: string;
  message: string;
  value: unknown;
}

export interface ValidationResult<T> {
  value: T;
  error?: never;
}

export interface ValidationError {
  value?: never;
  error: ValidationErrorDetail[];
}

/**
 * Generic Joi validation utility function.
 * Validates a value against a Joi schema and returns the validated value or throws BadRequestException.
 *
 * @param schema - Joi schema to validate against
 * @param value - Value to validate
 * @param fieldName - Name of the field being validated (used in error messages)
 * @returns Validated value of type R
 * @throws BadRequestException if validation fails
 */
export function validateJoi<T, R = T>(
  schema: Joi.Schema,
  value: unknown,
  fieldName: string,
): R {
  const validationResult = schema.validate(value, {
    abortEarly: false,
    stripUnknown: false,
    convert: true,
  });

  const { error, value: validatedValue } = validationResult as {
    error?: Joi.ValidationError;
    value: R;
  };

  if (error) {
    const errorMessages: ValidationErrorDetail[] = error.details.map(
      (detail) => ({
        field: detail.path.join('.') || fieldName,
        message: detail.message,
        value: detail.context?.value as unknown,
      }),
    );

    throwValidationError('Request validation failed', errorMessages);
  }

  return validatedValue;
}

/**
 * Throws a BadRequestException with validation error format.
 *
 * @param message - Main error message
 * @param errors - Array of validation error details
 * @throws BadRequestException with VALIDATION_ERROR code
 */
export function throwValidationError(
  message: string,
  errors: ValidationErrorDetail[],
): never {
  throw new BadRequestException({
    code: 'VALIDATION_ERROR',
    message,
    errors,
  });
}
