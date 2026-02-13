import { CartItem } from '@commerce/dtos';

import { BILLING_ACCOUNT_ID_CHAR, RELATED_PRODUCTS_CHAR } from './constants';

export const getRelatedProductIds = (cartItem: CartItem): string[] => {
  const characteristic = cartItem.product?.productCharacteristic?.find(
    (ch) => ch.name === RELATED_PRODUCTS_CHAR,
  );
  const value = characteristic?.value;
  if (!Array.isArray(value) || value.length === 0) return [];
  return value.filter(
    (v): v is string => typeof v === 'string' && v.length > 0,
  );
};

export const getCharacteristicStringValue = (
  cartItem: CartItem,
  name: string,
): string | undefined => {
  const ch = cartItem.product?.productCharacteristic?.find((c) => c.name === name);
  if (!ch || ch.value == null) return undefined;
  return typeof ch.value === 'string' ? ch.value : String(ch.value);
};
