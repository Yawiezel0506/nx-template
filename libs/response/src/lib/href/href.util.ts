import { requireEnvVariable, getEnvVariable } from '@commerce/tools';

/**
 * Generates an href for a TMF resource
 * @param endpointPath - The endpoint path for the resource (e.g., '/shoppingCart', '/productOrder')
 * @param resourceId - The resource identifier
 * @returns Absolute URL if API_HOST is configured, relative URL otherwise
 * @example
 * // With API_HOST and API_PATH_PREFIX:
 * generateHref('/shoppingCart', '123')
 * // → 'https://example.com/commerce/shoppingCart/123'
 *
 * // With API_HOST but no prefix:
 * generateHref('/shoppingCart', '123')
 * // → 'https://example.com/shoppingCart/123'
 *
 * // Without API_HOST (local):
 * generateHref('/shoppingCart', '123')
 * // → '/shoppingCart/123'
 */
export function generateHref(endpointPath: string, resourceId: string): string {
  const path = `${endpointPath}/${resourceId}`;

  const apiHost = getEnvVariable('API_HOST');
  if (!apiHost) {
    return path;
  }

  const env = requireEnvVariable('ENV');
  const protocol = env === 'local' ? 'http' : 'https';
  let href = `${protocol}://${apiHost}`;

  const apiPathPrefix = getEnvVariable('API_PATH_PREFIX');
  if (apiPathPrefix) {
    href += `/${apiPathPrefix}`;
  }

  href += path;

  return href;
}

/**
 * Generates hrefs for shopping cart resources
 */
export function generateShoppingCartHref(cartId: string): string {
  return generateHref('/shoppingCart', cartId);
}

/**
 * Generates hrefs for product order resources
 */
export function generateProductOrderHref(orderId: string): string {
  return generateHref('/productOrder', orderId);
}

/**
 * Generates hrefs for cancel product order resources
 */
export function generateCancelProductOrderHref(cancelOrderId: string): string {
  return generateHref('/cancelProductOrder', cancelOrderId);
}
