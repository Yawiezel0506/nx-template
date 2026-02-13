import { BaseAuthContext } from '@commerce/auth';
import { ProductInventoryClient } from '@commerce/connectX-gateway';
import { CartItem } from '@commerce/dtos';

import {
  BILLING_ACCOUNT_ID_CHAR,
  PI_LIST_QUERY_PARAM_BILLING_ACCOUNT,
  VALID_PI_STATUSES,
} from './constants';
import {
  getCharacteristicStringValue,
  getRelatedProductIds,
} from './get-related-product-ids.helper';
import { isDeliveryOrActionType } from './pi-type.helper';

export const getRelatedProductIdsOrResolveFromBillingAccount = async (
  cartItem: CartItem,
  authContext: BaseAuthContext,
  productInventoryClient: ProductInventoryClient,
): Promise<string[]> => {
  const fromChar = getRelatedProductIds(cartItem);
  if (fromChar.length > 0) return fromChar;

  const billingAccountId = getCharacteristicStringValue(
    cartItem,
    BILLING_ACCOUNT_ID_CHAR,
  );
  if (!billingAccountId?.trim()) return [];

  const products = await productInventoryClient.listProducts(authContext, {
    [PI_LIST_QUERY_PARAM_BILLING_ACCOUNT]: billingAccountId,
  });
  const filtered = products.filter(
    (p) =>
      p.id &&
      VALID_PI_STATUSES.includes(p.status) &&
      !isDeliveryOrActionType(p),
  );
  return filtered.map((p) => p.id as string);
};
