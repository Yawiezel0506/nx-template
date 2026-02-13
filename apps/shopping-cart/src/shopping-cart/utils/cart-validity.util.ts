import { TimePeriod } from '@commerce/dtos';

/**
 * TimePeriod with required endDateTime for shopping cart validity.
 * Used internally to ensure type safety when generating cart validity.
 */
export type CartValidityPeriod = TimePeriod & {
  endDateTime: string;
  startDateTime: string;
};

/**
 * Gets cart expiration days based on environment.
 * - local/dev: 1 day
 * - ppe/prod: 90 days
 *
 * @param env - Environment name (e.g., 'local', 'dev', 'ppe', 'prod')
 * @returns Number of days until expiration
 */
function getCartExpirationDays(env: string): number {
  const envLower = env.toLowerCase();
  if (envLower === 'local' || envLower === 'dev' || envLower === 'dbs-dev') {
    return 1;
  }
  return 90;
}

/**
 * Generates validFor TimePeriod for a shopping cart with environment-based validity.
 * Used internally to set validFor during cart creation.
 *
 * @param env - Environment name (e.g., 'local', 'dev', 'ppe', 'prod'). Defaults to 'local'.
 * @returns TimePeriod with startDateTime and endDateTime
 */
export function generateCartValidity(env = 'local'): CartValidityPeriod {
  const startDateTime = new Date();
  const endDateTime = new Date(startDateTime);
  const expirationDays = getCartExpirationDays(env);
  endDateTime.setDate(endDateTime.getDate() + expirationDays);

  return {
    startDateTime: startDateTime.toISOString(),
    endDateTime: endDateTime.toISOString(),
  };
}
