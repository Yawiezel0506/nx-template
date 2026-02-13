/**
 * Paginates an array based on offset and limit
 */
export function paginate<T>(
  items: T[],
  offset?: number,
  limit?: number,
): { items: T[]; totalCount: number } {
  const totalCount = items.length;
  const start = offset ?? 0;
  const end = limit ? start + limit : undefined;

  const paginatedItems = items.slice(start, end);

  return {
    items: paginatedItems,
    totalCount,
  };
}
