import {
  MONEY_FIELD_ORDER,
  PRICE_ALTERATION_FIELD_ORDER,
  PRICE_FIELD_ORDER,
  PRODUCT_PRICE_FIELD_ORDER,
  TAX_ITEM_FIELD_ORDER,
} from '@commerce/dtos';

import { reorderFields } from './field-ordering.util';

/**
 * Reorders Money object fields
 */
const reorderMoneyFields = (
  money: Record<string, unknown>,
): Record<string, unknown> => {
  return reorderFields(money, MONEY_FIELD_ORDER);
};

/**
 * Reorders TaxItem object fields
 */
const reorderTaxItemFields = (
  taxItem: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(taxItem, TAX_ITEM_FIELD_ORDER);
  // Process nested taxAmount (Money object)
  if (ordered.taxAmount && typeof ordered.taxAmount === 'object') {
    ordered.taxAmount = reorderMoneyFields(
      ordered.taxAmount as Record<string, unknown>,
    );
  }
  return ordered;
};

/**
 * Reorders Price object fields and processes nested structures
 */
export const reorderPriceFields = (
  price: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(price, PRICE_FIELD_ORDER);

  // Process dutyFreeAmount (Money object)
  if (ordered.dutyFreeAmount && typeof ordered.dutyFreeAmount === 'object') {
    ordered.dutyFreeAmount = reorderMoneyFields(
      ordered.dutyFreeAmount as Record<string, unknown>,
    );
  }

  // Process taxIncludedAmount (Money object)
  if (
    ordered.taxIncludedAmount &&
    typeof ordered.taxIncludedAmount === 'object'
  ) {
    ordered.taxIncludedAmount = reorderMoneyFields(
      ordered.taxIncludedAmount as Record<string, unknown>,
    );
  }

  // Process tax array (TaxItem objects)
  if (Array.isArray(ordered.tax)) {
    ordered.tax = ordered.tax.map((item: unknown) => {
      if (item && typeof item === 'object') {
        return reorderTaxItemFields(item as Record<string, unknown>);
      }
      return item;
    });
  }

  return ordered;
};

/**
 * Reorders PriceAlteration object fields and processes nested Price objects
 */
const reorderPriceAlterationFields = (
  priceAlteration: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(priceAlteration, PRICE_ALTERATION_FIELD_ORDER);

  // Process nested price object
  if (ordered.price && typeof ordered.price === 'object') {
    ordered.price = reorderPriceFields(
      ordered.price as Record<string, unknown>,
    );
  }

  // Process productOfferingPrice if it exists (reference object, no reordering needed)
  // But we could add reference field ordering if needed

  return ordered;
};

/**
 * Reorders ProductPrice object fields and processes nested Price structures
 */
export const reorderProductPriceFields = (
  productPrice: Record<string, unknown>,
): Record<string, unknown> => {
  const ordered = reorderFields(productPrice, PRODUCT_PRICE_FIELD_ORDER);
  // Process nested Price structures (price object and productPriceAlteration array)
  return processPriceStructures(ordered);
};

/**
 * Recursively processes Price objects in nested structures
 * Handles Price objects in price fields and priceAlteration arrays
 */
export const processPriceStructures = (
  obj: Record<string, unknown>,
): Record<string, unknown> => {
  // Process price field if it exists
  if (obj.price && typeof obj.price === 'object') {
    obj.price = reorderPriceFields(obj.price as Record<string, unknown>);
  }

  // Process priceAlteration array if it exists
  if (Array.isArray(obj.priceAlteration)) {
    obj.priceAlteration = obj.priceAlteration.map((item: unknown) => {
      if (item && typeof item === 'object') {
        return reorderPriceAlterationFields(item as Record<string, unknown>);
      }
      return item;
    });
  }

  // Process productPriceAlteration array if it exists (for ProductPrice objects)
  if (Array.isArray(obj.productPriceAlteration)) {
    obj.productPriceAlteration = obj.productPriceAlteration.map(
      (item: unknown) => {
        if (item && typeof item === 'object') {
          return reorderPriceAlterationFields(item as Record<string, unknown>);
        }
        return item;
      },
    );
  }

  return obj;
};
