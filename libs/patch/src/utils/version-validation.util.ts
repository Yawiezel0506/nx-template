import { ConflictException } from '@nestjs/common';

import type { Mapper } from '../types';

/**
 * Validates and sets the version on a Mongoose document for optimistic locking.
 * Throws ConflictException if the client version doesn't match the document version.
 *
 * Uses a flexible type constraint to accept Mongoose documents and DTOs that don't
 * have explicit index signatures, while still ensuring the document has a `__v` property.
 *
 * @param document - The Mongoose document to validate (must have __v property)
 * @param clientVersion - The version number from the client (x-version header)
 * @param resourceId - The resource identifier (for error messages)
 * @param resourceType - The resource type name (for error messages, e.g., "Shopping cart", "Product order")
 * @throws ConflictException if versions don't match
 */
export function validateAndSetVersion(
  document: Mapper,
  clientVersion: number,
  resourceId: string,
  resourceType: string,
): Mapper {
  if (document.__v !== clientVersion) {
    throw new ConflictException(
      `${resourceType} ${resourceId} has version conflict. Please get the latest version and try again.`,
    );
  }
  document.__v = clientVersion;
  return document;
}
