import {
  generateCancelProductOrderHref,
  generateProductOrderHref,
  generateShoppingCartHref,
} from './href.util';
import {
  isCancelProductOrder,
  isProductOrder,
  isShoppingCart,
} from './resource-type.util';

/**
 * Adds href to a single item
 */
export function addHrefToItem(data: unknown): unknown {
  if (!data || typeof data !== 'object') {
    return data;
  }

  const obj = data as Record<string, unknown>;
  if (!obj.id || typeof obj.id !== 'string') {
    return data;
  }

  if (isShoppingCart(obj)) {
    obj.href = generateShoppingCartHref(obj.id);
  } else if (isProductOrder(obj)) {
    obj.href = generateProductOrderHref(obj.id);
  } else if (isCancelProductOrder(obj)) {
    obj.href = generateCancelProductOrderHref(obj.id);
  }

  return obj;
}

/**
 * Adds href to TMF resources (handles arrays and single objects)
 */
export function addHref(data: unknown): unknown {
  if (!data || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => addHrefToItem(item));
  }

  return addHrefToItem(data);
}
