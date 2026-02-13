/**
 * Selects specific fields from an object based on a comma-separated field list
 * Supports first-level attributes only (as per TMF specification)
 */
export function selectFields<T>(obj: T, fields?: string): Partial<T> {
  if (!fields) {
    return obj;
  }

  const fieldList = fields.split(',').map((f) => f.trim());
  const result: Partial<T> = {};
  const objRecord = obj as Record<string, unknown>;

  for (const field of fieldList) {
    if (field in objRecord) {
      result[field as keyof T] = objRecord[field] as T[keyof T];
    }
  }

  return result;
}

/**
 * Selects specific fields from an array of objects
 */
export function selectFieldsFromArray<T>(
  items: T[],
  fields?: string,
): Partial<T>[] {
  if (!fields) {
    return items;
  }

  return items.map(
    (item) =>
      selectFields(item as Record<string, unknown>, fields) as Partial<T>,
  );
}
