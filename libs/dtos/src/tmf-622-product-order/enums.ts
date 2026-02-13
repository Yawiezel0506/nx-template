/**
 * Possible values for the state of the order
 */
export enum ProductOrderStateEnum {
  Draft = 'draft',
  Acknowledged = 'acknowledged',
  Rejected = 'rejected',
  Pending = 'pending',
  Held = 'held',
  InProgress = 'inProgress',
  Cancelled = 'cancelled',
  Completed = 'completed',
  Failed = 'failed',
  Partial = 'partial',
  AssessingCancellation = 'assessingCancellation',
  PendingCancellation = 'pendingCancellation',
}

/**
 * Possible values for the state of the product order item
 */
export enum ProductOrderItemStateEnum {
  Draft = 'draft',
  Acknowledged = 'acknowledged',
  Rejected = 'rejected',
  Pending = 'pending',
  Held = 'held',
  InProgress = 'inProgress',
  Cancelled = 'cancelled',
  Completed = 'completed',
  Failed = 'failed',
  AssessingCancellation = 'assessingCancellation',
  PendingCancellation = 'pendingCancellation',
}

/**
 * Possible values for the state of a task
 */
export enum TaskStateEnum {
  Acknowledged = 'acknowledged',
  TerminatedWithError = 'terminatedWithError',
  InProgress = 'inProgress',
  Done = 'done',
}
