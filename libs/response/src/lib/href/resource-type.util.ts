/**
 * Determines if an object is a ShoppingCart resource
 */
export function isShoppingCart(obj: Record<string, unknown>): boolean {
  return 'cartItem' in obj;
}

/**
 * Determines if an object is a ProductOrder resource
 */
export function isProductOrder(obj: Record<string, unknown>): boolean {
  return 'productOrderItem' in obj;
}

/**
 * Determines if an object is a CancelProductOrder resource
 */
export function isCancelProductOrder(obj: Record<string, unknown>): boolean {
  return 'productOrder' in obj && !('productOrderItem' in obj);
}
