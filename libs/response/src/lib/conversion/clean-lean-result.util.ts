/**
 * Removes internal MongoDB fields from `.lean()` query results.
 *
 * `.lean()` queries bypass Mongoose transforms, so schema-level `toJSON()` transforms
 * don't apply. This utility function removes MongoDB internal fields to ensure TMF compliance.
 *
 * Removes:
 * - _id: MongoDB document ID (not part of TMF spec, we use custom 'id' field)
 * - _channelId: Channel identifier (internal, not part of TMF spec)
 * - _expiresAt: Expiration timestamp (internal, not part of TMF spec)
 * - createdAt: Timestamp (internal, not part of TMF spec)
 * - updatedAt: Timestamp (internal, not part of TMF spec)
 *
 * Preserves:
 * - __v: Mongoose version key (preserved as enumerable for version header extraction)
 *
 * @param data - The data to clean (can be a single object, array, or nested structure)
 * @returns Cleaned data with MongoDB fields removed (__v preserved as enumerable)
 */
export function cleanLeanResult<T>(data: T): T {
  if (!data || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => cleanLeanResult(item)) as T;
  }

  const obj = data as Record<string, unknown>;

  delete obj['_id'];
  delete obj['_channelId'];
  delete obj['_expiresAt'];
  delete obj['createdAt'];
  delete obj['updatedAt'];

  for (const key in obj) {
    if (Array.isArray(obj[key])) {
      obj[key] = (obj[key] as unknown[]).map((item) => cleanLeanResult(item));
    } else if (obj[key] && typeof obj[key] === 'object') {
      obj[key] = cleanLeanResult(obj[key]);
    }
  }

  return obj as T;
}
