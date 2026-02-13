import { Product } from '@commerce/dtos';

import { INVALID_PI_TYPES } from './constants';

export const isDeliveryOrActionType = (product: Product): boolean => {
  const type = (product['@type'] ?? '').toLowerCase();
  return INVALID_PI_TYPES.some((t) => type.includes(t));
};
