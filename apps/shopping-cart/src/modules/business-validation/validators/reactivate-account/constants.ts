import { ProductStatusType } from '@commerce/dtos';

export const OFFER_TYPE_ACTION = 'Action';
export const PRODUCT_ACTION_CHAR_NAME = 'Product Action';
export const REACTIVATE_ACCOUNT_VALUE = 'ReactivateAccount';

export const BILLING_ACCOUNT_ID_CHAR = 'billingAccountId';
export const RELATED_PRODUCTS_CHAR = 'relatedProducts';

export const PI_LIST_QUERY_PARAM_BILLING_ACCOUNT = 'billingAccount.id';

export const INVALID_PI_TYPES = ['delivery', 'action'];
export const VALID_PI_STATUSES = [
  ProductStatusType.Suspended,
  ProductStatusType.Terminated,
];
