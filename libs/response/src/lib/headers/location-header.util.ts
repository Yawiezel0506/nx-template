/**
 * Extracts href from JSON object
 * @param data - Response data object
 * @returns href string if found, undefined otherwise
 */
export function extractHref(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') {
    return undefined;
  }

  const obj = data as Record<string, unknown>;

  // Check for href property
  if ('href' in obj) {
    const href = obj['href'];
    if (typeof href === 'string' && href.length > 0) {
      return href;
    }
  }

  return undefined;
}
