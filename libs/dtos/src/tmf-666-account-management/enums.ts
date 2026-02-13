/**
 * Lifecycle state of a party account (e.g. Active, Closed, Suspended)
 */
export enum PartyAccountStateEnum {
  Active = 'active',
  Closed = 'closed',
  Suspended = 'suspended',
}

/**
 * Enumeration for BillingAccount ratingType
 */
export enum BillingAccountRatingTypeEnum {
  PREPAID = 'prepaid',
  PAY_AT_BILL = 'payAtBill',
  SUBSCRIPTION = 'subscription',
}

/**
 * Enumeration for billing period values
 */
export enum BillingPeriodEnum {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}
