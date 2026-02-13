/**
 * Requires an environment variable to be set.
 * Throws an error if the environment variable is missing or undefined.
 *
 * @param name - The name of the environment variable (e.g., 'ENV', 'PORT')
 * @returns The value of the environment variable as a string
 * @throws Error if the environment variable is not set
 *
 * @example
 * ```typescript
 * const env = requireEnvVariable('ENV');
 * const port = requireEnvVariable('PORT');
 * ```
 */
export const requireEnvVariable = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }
  return value;
};

/**
 * Gets an environment variable value.
 * Returns undefined if the environment variable is missing or undefined.
 * Does not throw an error.
 *
 * @param name - The name of the environment variable (e.g., 'LOG_LEVEL', 'PORT')
 * @returns The value of the environment variable as a string, or undefined if not set
 *
 * @example
 * ```typescript
 * const logLevel = getEnvVariable('LOG_LEVEL') || 'info';
 * const port = getEnvVariable('PORT');
 * ```
 */
export const getEnvVariable = (name: string): string | undefined => {
  return process.env[name];
};
