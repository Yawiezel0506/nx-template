import {
  CANCEL_PRODUCT_ORDER_FIELD_ORDER,
  ORDER_PRICE_FIELD_ORDER,
  PRODUCT_FIELD_ORDER,
  PRODUCT_ORDER_FIELD_ORDER,
  PRODUCT_ORDER_ITEM_FIELD_ORDER,
} from '@commerce/dtos';

import { reorderFields } from './field-ordering.util';
import {
  processPriceStructures,
  reorderProductPriceFields,
} from './price-field-ordering.util';

const TIME_PERIOD_FIELD_ORDER = ['startDateTime', 'endDateTime'] as const;

const processNestedValue = (value: unknown): unknown => {
  if (!value || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => processNestedValue(item));
  }

  const obj = value as Record<string, unknown>;

  if ('startDateTime' in obj || 'endDateTime' in obj) {
    return reorderFields(obj, TIME_PERIOD_FIELD_ORDER);
  }

  if (
    'itemPrice' in obj ||
    'itemTotalPrice' in obj ||
    'productOrderItem' in obj
  ) {
    return reorderProductOrderItemFields(obj);
  }

  // Process ProductPrice objects (in productPrice arrays)
  if ('priceType' in obj && 'price' in obj && 'productPriceAlteration' in obj) {
    return reorderProductPriceFields(obj);
  }

  // Process Product objects (ProductRefOrValue)
  if ('productCharacteristic' in obj || 'productPrice' in obj) {
    const processed = reorderFields(obj, PRODUCT_FIELD_ORDER);
    // Process productPrice array if it exists
    if (Array.isArray(processed.productPrice)) {
      processed.productPrice = processed.productPrice.map((item: unknown) => {
        if (item && typeof item === 'object') {
          return reorderProductPriceFields(item as Record<string, unknown>);
        }
        return item;
      });
    }
    return processed;
  }

  return obj;
};

const processNestedValueAsRecord = (
  value: Record<string, unknown>,
): Record<string, unknown> => {
  return processNestedValue(value) as Record<string, unknown>;
};

const processFields = (
  obj: Record<string, unknown>,
  fieldProcessors: Record<
    string,
    (value: Record<string, unknown>) => Record<string, unknown>
  >,
): Record<string, unknown> => {
  return Object.entries(fieldProcessors).reduce((acc, [field, processor]) => {
    if (field in acc) {
      if (Array.isArray(acc[field])) {
        acc[field] = acc[field].map((item: unknown) =>
          processor(item as Record<string, unknown>),
        );
      } else if (acc[field] && typeof acc[field] === 'object') {
        acc[field] = processor(acc[field] as Record<string, unknown>);
      }
    }
    return acc;
  }, obj);
};

export const reorderOrderPriceFields = (
  orderPrice: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(orderPrice, ORDER_PRICE_FIELD_ORDER);
  // Process nested Price structures (price object and priceAlteration array)
  return processPriceStructures(ordered);
};

export const reorderProductOrderItemFields = (
  productOrderItem: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(
    productOrderItem,
    PRODUCT_ORDER_ITEM_FIELD_ORDER,
  );
  return processFields(ordered, {
    productOrderItem: reorderProductOrderItemFields,
    itemPrice: reorderOrderPriceFields,
    itemTotalPrice: reorderOrderPriceFields,
    product: processNestedValueAsRecord,
  });
};

export const reorderProductOrderFields = (
  productOrder: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(productOrder, PRODUCT_ORDER_FIELD_ORDER);
  return processFields(ordered, {
    productOrderItem: reorderProductOrderItemFields,
    orderTotalPrice: reorderOrderPriceFields,
    agreement: processNestedValueAsRecord,
    channel: processNestedValueAsRecord,
    note: processNestedValueAsRecord,
    payment: processNestedValueAsRecord,
    productOfferingQualification: processNestedValueAsRecord,
    quote: processNestedValueAsRecord,
    relatedParty: processNestedValueAsRecord,
  });
};

export const reorderCancelProductOrderFields = (
  cancelProductOrder: Record<string, unknown>,
): Record<string, unknown> => {
  return reorderFields(cancelProductOrder, CANCEL_PRODUCT_ORDER_FIELD_ORDER);
};
