/**
 * Converts a 14-digit number (YYYYMMDDHHmmss format) to ISO 8601 string.
 * @param value - 14-digit number representing datetime (e.g., 20240112143000)
 * @returns ISO 8601 formatted string (e.g., "2024-01-12T14:30:00.000Z")
 * @throws Error if the format is invalid
 */
export const convertEventTimeToIso = (value: number): string => {
  const s = value.toString();

  if (!/^\d{14}$/.test(s)) {
    throw new Error(`Invalid datetime format: ${value}`);
  }

  const year = Number(s.slice(0, 4));
  const month = Number(s.slice(4, 6)) - 1; // JS months are 0-based
  const day = Number(s.slice(6, 8));
  const hour = Number(s.slice(8, 10));
  const minute = Number(s.slice(10, 12));
  const second = Number(s.slice(12, 14));

  const date = new Date(Date.UTC(year, month, day, hour, minute, second));
  return date.toISOString();
};

/**
 * Converts milliseconds to seconds.
 * @param ms - Duration in milliseconds
 * @returns Duration in seconds
 */
export const msToSeconds = (ms: number): number => {
  return ms / 1000;
};
