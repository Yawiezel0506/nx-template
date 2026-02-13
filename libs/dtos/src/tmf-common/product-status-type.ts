/**
 * Possible values for the status of the product
 */
export enum ProductStatusType {
  Created = 'created',
  PendingActive = 'pendingActive',
  Cancelled = 'cancelled',
  Active = 'active',
  PendingTerminate = 'pendingTerminate',
  Terminated = 'terminated',
  Suspended = 'suspended',
  Aborted = 'aborted',
}

/**
 * Array of product status values (e.g. for Mongoose enum schema)
 */
export const PRODUCT_STATUS_VALUES = Object.values(
  ProductStatusType,
) as readonly string[];
