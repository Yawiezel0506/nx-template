import * as fastJsonPatch from 'fast-json-patch';
import * as Joi from 'joi';

import { validateJoi } from '@commerce/joi';

/**
 * Validates JSON Patch operations by applying them to an empty object and validating the result.
 * Only supports 'add' and 'replace' operations for validation purposes.
 *
 * @param operations - Array of JSON Patch operations
 * @param schema - Joi schema to validate the result against
 * @returns The original operations array if validation passes
 * @throws Error if unsupported operation type is used
 * @throws JsonPatchError if JSON Patch format is invalid
 * @throws BadRequestException if Joi validation fails
 *
 * @example
 * ```typescript
 * const operations = [
 *   { op: 'add', path: '/cartItem', value: [] },
 *   { op: 'add', path: '/cartItem/0', value: { quantity: 1 } }
 * ];
 * const validated = validateJsonPatchPayload(operations, shoppingCartUpdateSchema);
 * // Returns: operations array if valid, throws if invalid
 * ```
 */
export function validateJsonPatchPayload(
  operations: fastJsonPatch.Operation[],
  schema: Joi.ObjectSchema,
): fastJsonPatch.Operation[] {
  const ALLOWED_OPS = new Set(['add', 'replace']);

  for (const op of operations) {
    if (!ALLOWED_OPS.has(op.op)) {
      throw new Error(`Unsupported JSON Patch op: ${op.op}`);
    }
  }

  const formatError = fastJsonPatch.validate(operations);
  if (formatError) {
    throw new fastJsonPatch.JsonPatchError(
      formatError.message,
      formatError.name,
      formatError.index,
      formatError.operation,
    );
  }

  // Convert 'replace' to 'add' for empty object application
  // Replace requires path to exist, but we're validating structure, not path existence
  const normalizedOperations: fastJsonPatch.Operation[] = operations.map(
    (op) => {
      if (op.op === 'replace') {
        return { ...op, op: 'add' };
      }
      return op;
    },
  );

  const { newDocument } = fastJsonPatch.applyPatch(
    {},
    normalizedOperations,
    false, // validateOperation: false (already validated format above)
    false, // mutateDocument - clone instead of mutating
  );

  // Validate the resulting object against Joi schema
  validateJoi(schema, newDocument, 'patch');

  // Return the original operations array (not the applied JSON)
  // The merge service needs the operations to apply to the actual document
  return operations;
}
