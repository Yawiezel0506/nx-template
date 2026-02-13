import { BaseAuthContext } from '@commerce/auth';

/**
 * Extracts tenantId from method arguments
 *
 * Supports two patterns:
 * 1. First parameter is a string (for SequencesClient.getNext)
 * 2. BaseAuthContext object with tenantId property
 *
 * @param args - Method arguments array
 * @returns tenantId string or undefined if not found
 */
export function extractTenantId(args: unknown[]): string | undefined {
  // Check if first parameter is a string (for SequencesClient.getNext)
  if (args.length > 0 && typeof args[0] === 'string') {
    return args[0];
  }

  // Otherwise, look for BaseAuthContext in parameters
  for (const arg of args) {
    if (arg && typeof arg === 'object' && 'tenantId' in arg) {
      return (arg as BaseAuthContext).tenantId;
    }
  }

  return undefined;
}
