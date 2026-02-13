import { PRODUCT_FIELD_ORDER } from '@commerce/dtos';

import {
  reorderPriceFields,
  reorderProductPriceFields,
} from './price-field-ordering.util';
import {
  reorderCancelProductOrderFields,
  reorderProductOrderFields,
} from './product-order-field-ordering.util';
import { reorderShoppingCartFields } from './shopping-cart-field-ordering.util';

const TIME_PERIOD_FIELD_ORDER = ['startDateTime', 'endDateTime'] as const;

/**
 * Generic function to reorder object fields according to preferred order
 * Unknown fields are appended at the end
 */
export function reorderFields(
  obj: Record<string, unknown>,
  preferredOrder: readonly string[],
): Record<string, unknown> {
  const ordered: Record<string, unknown> = {};
  const seen = new Set<string>();

  for (const key of preferredOrder) {
    if (key in obj) {
      ordered[key] = obj[key];
      seen.add(key);
    }
  }

  for (const key in obj) {
    if (!seen.has(key)) {
      ordered[key] = obj[key];
    }
  }

  return ordered;
}

/**
 * Detects if an object is a Price object (has dutyFreeAmount or taxIncludedAmount)
 * but is not a CartPrice, OrderPrice, or ProductPrice (which have additional fields)
 */
function isStandalonePriceObject(obj: Record<string, unknown>): boolean {
  return (
    ('dutyFreeAmount' in obj || 'taxIncludedAmount' in obj) &&
    !('priceType' in obj) && // CartPrice/OrderPrice/ProductPrice have priceType
    !('name' in obj) && // CartPrice/OrderPrice/ProductPrice have name
    !('productOfferingPrice' in obj) && // CartPrice/OrderPrice/ProductPrice have productOfferingPrice
    !('productPriceAlteration' in obj) // ProductPrice has productPriceAlteration
  );
}

/**
 * Detects if an object is a ProductPrice object
 */
function isProductPriceObject(obj: Record<string, unknown>): boolean {
  return (
    'priceType' in obj &&
    'price' in obj &&
    ('productPriceAlteration' in obj ||
      ('productOfferingPrice' in obj && !('itemPrice' in obj))) // Not CartPrice/OrderPrice
  );
}

/**
 * Detects if an object is a Product object (has productCharacteristic or productPrice)
 */
function isProductObject(obj: Record<string, unknown>): boolean {
  return (
    ('productCharacteristic' in obj || 'productPrice' in obj) &&
    !('cartItem' in obj) && // Not a CartItem
    !('productOrderItem' in obj) && // Not a ProductOrderItem
    !('itemPrice' in obj) && // Not a price container
    !('itemTotalPrice' in obj) // Not a price container
  );
}

/**
 * Recursively processes nested objects and arrays to find Price and Product objects
 * Only processes objects that aren't already handled by specific field ordering utilities
 */
function processNestedPriceAndProduct(value: unknown): unknown {
  if (!value || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => processNestedPriceAndProduct(item));
  }

  const obj = value as Record<string, unknown>;
  const processed: Record<string, unknown> = {};

  // First, process all nested structures recursively
  for (const key in obj) {
    processed[key] = processNestedPriceAndProduct(obj[key]);
  }

  // Then check if this object itself needs reordering
  // Only process standalone Price objects (not CartPrice/OrderPrice/ProductPrice which are handled elsewhere)
  if (isStandalonePriceObject(processed)) {
    return reorderPriceFields(processed);
  }

  // Process ProductPrice objects
  if (isProductPriceObject(processed)) {
    return reorderProductPriceFields(processed);
  }

  // Process Product objects
  if (isProductObject(processed)) {
    const productProcessed = reorderFields(processed, PRODUCT_FIELD_ORDER);
    // Process productPrice array if it exists
    if (Array.isArray(productProcessed.productPrice)) {
      productProcessed.productPrice = productProcessed.productPrice.map(
        (item: unknown) => {
          if (item && typeof item === 'object') {
            return reorderProductPriceFields(item as Record<string, unknown>);
          }
          return item;
        },
      );
    }
    return productProcessed;
  }

  return processed;
}

/**
 * Reorders fields for a single item based on resource type
 * Delegates to appropriate utility based on detected resource type
 */
export function reorderItemFields(item: unknown): unknown {
  if (!item || typeof item !== 'object' || Array.isArray(item)) {
    return item;
  }

  const obj = item as Record<string, unknown>;

  // Handle top-level resource types first
  if ('cartItem' in obj || 'cartTotalPrice' in obj) {
    return reorderShoppingCartFields(obj);
  }

  if ('productOrderItem' in obj || 'orderTotalPrice' in obj) {
    return reorderProductOrderFields(obj);
  }

  if (
    'productOrder' in obj &&
    ('cancellationReason' in obj ||
      'effectiveCancellationDate' in obj ||
      'requestedCancellationDate' in obj)
  ) {
    return reorderCancelProductOrderFields(obj);
  }

  if ('startDateTime' in obj || 'endDateTime' in obj) {
    return reorderFields(obj, TIME_PERIOD_FIELD_ORDER);
  }

  // Process standalone Price objects (not CartPrice/OrderPrice/ProductPrice)
  if (isStandalonePriceObject(obj)) {
    return reorderPriceFields(obj);
  }

  // Process ProductPrice objects
  if (isProductPriceObject(obj)) {
    return reorderProductPriceFields(obj);
  }

  // Process Product objects
  if (isProductObject(obj)) {
    const productProcessed = reorderFields(obj, PRODUCT_FIELD_ORDER);
    // Process productPrice array if it exists
    if (Array.isArray(productProcessed.productPrice)) {
      productProcessed.productPrice = productProcessed.productPrice.map(
        (item: unknown) => {
          if (item && typeof item === 'object') {
            return reorderProductPriceFields(item as Record<string, unknown>);
          }
          return item;
        },
      );
    }
    return productProcessed;
  }

  // Process any nested structures that might contain Price or Product objects
  return processNestedPriceAndProduct(obj);
}

/**
 * Reorders fields in response data (handles arrays and single objects)
 * Main entry point for field ordering
 */
export function reorderResponseFields(data: unknown): unknown {
  if (!data || typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => reorderItemFields(item));
  }

  return reorderItemFields(data);
}
