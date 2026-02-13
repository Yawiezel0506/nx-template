// Field order constants for common TMF types
// Organized for optimal UX: type first, logical grouping, metadata last

/**
 * Field order for Price objects
 * @type first for polymorphic type identification
 * Monetary values grouped together
 * Metadata fields at the end
 */
export const PRICE_FIELD_ORDER: readonly string[] = [
  '@type',
  'dutyFreeAmount',
  'taxIncludedAmount',
  'tax',
  'percentage',
  'taxRate',
  '@baseType',
  '@schemaLocation',
] as const;

/**
 * Field order for Money objects
 * Unit before value for logical reading
 */
export const MONEY_FIELD_ORDER: readonly string[] = ['unit', 'value'] as const;

/**
 * Field order for TaxItem objects
 * @type first for polymorphic type identification
 * Identification fields (id, href) before tax details
 * Metadata fields at the end
 */
export const TAX_ITEM_FIELD_ORDER: readonly string[] = [
  '@type',
  'id',
  'href',
  'taxCategory',
  'taxName',
  'taxRate',
  'taxAmount',
  '@baseType',
  '@schemaLocation',
] as const;

/**
 * Field order for PriceAlteration objects
 * @type first for polymorphic type identification
 * Core fields (priceType, name, description) before details
 * Price object and alterations grouped together
 * Metadata fields at the end
 */
export const PRICE_ALTERATION_FIELD_ORDER: readonly string[] = [
  '@type',
  'priceType',
  'name',
  'description',
  'priority',
  'price',
  'applicationDuration',
  'recurringChargePeriod',
  'unitOfMeasure',
  'productOfferingPrice',
  '@baseType',
  '@schemaLocation',
] as const;

/**
 * Field order for ProductPrice objects
 * @type first for polymorphic type identification
 * Similar structure to CartPrice/OrderPrice
 */
export const PRODUCT_PRICE_FIELD_ORDER: readonly string[] = [
  '@type',
  'name',
  'description',
  'priceType',
  'recurringChargePeriod',
  'unitOfMeasure',
  'billingAccount',
  'productOfferingPrice',
  'price', // Price object (will be reordered internally)
  'productPriceAlteration', // Price alterations array
  '@baseType',
  '@schemaLocation',
] as const;

/**
 * Field order for Product objects (ProductRefOrValue)
 * @type first for polymorphic type identification
 * Identification fields before product details
 * Metadata fields at the end
 */
export const PRODUCT_FIELD_ORDER: readonly string[] = [
  '@type',
  'id',
  'href',
  'isBundle',
  'name',
  'productCharacteristic',
  'productPrice', // ProductPrice array (will be reordered internally)
  'productRelationship',
  '@baseType',
  '@schemaLocation',
] as const;
