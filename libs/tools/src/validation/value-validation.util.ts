/**
 * Checks if a value is defined (not null, not undefined, and not empty string).
 * Useful for numbers, objects, arrays, and strings where falsy values like 0, [], {} are valid,
 * but empty string is treated as "not present".
 *
 * @param value - The value to check
 * @returns True if value is not null, not undefined, and not empty string, false otherwise
 *
 * @example
 * ```typescript
 * // For numbers (0 is valid)
 * if (isDefined(price.dutyFreeAmount)) { ... }
 *
 * // For objects/arrays (empty is valid)
 * if (isDefined(productSpec)) { ... }
 *
 * // For strings (empty string is rejected)
 * if (isDefined(term.name)) { ... }
 * ```
 */
export const isDefined = <T>(value: T | null | undefined): value is T => {
  return value !== undefined && value !== null && value !== '';
};

/**
 * Checks if a value is defined and not empty.
 * For arrays: checks that array exists and has at least one element.
 * For objects: checks that object exists and has at least one key.
 * For other types: uses isDefined check (rejects null, undefined, empty string).
 *
 * @param value - The value to check
 * @returns True if value is defined and not empty, false otherwise
 *
 * @example
 * ```typescript
 * // For arrays (empty array is rejected)
 * if (isDefinedAndNotEmpty(cartItems)) {
 *   dto.cartItems = cartItems; // Only if array has items
 * }
 *
 * // For objects (empty object is rejected)
 * if (isDefinedAndNotEmpty(productSpec)) {
 *   dto.productSpec = productSpec; // Only if object has keys
 * }
 *
 * // For strings/numbers (uses isDefined logic)
 * if (isDefinedAndNotEmpty(name)) {
 *   dto.name = name; // Only if not empty string
 * }
 * ```
 */
export const isDefinedAndNotEmpty = <T>(
  value: T | null | undefined,
): value is T => {
  if (!isDefined(value)) {
    return false;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === 'object' && value !== null) {
    return Object.keys(value).length > 0;
  }

  return true;
};
