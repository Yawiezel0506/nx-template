// Field order constants organized logically:
// 1. Simple fields (id, href, @type, basic properties)
// 2. Product-related fields
// 3. Items (nested items)
// 4. Totals (prices)
// 5. Other/recursive fields (relationships, notes, terms, etc.)
// 6. Metadata (@baseType, @schemaLocation)

export const SHOPPING_CART_FIELD_ORDER: readonly string[] = [
  'id',
  'href',
  '@type',
  'cartItem',
  'cartTotalPrice',
  'contactMedium',
  'relatedParty',
  'validFor',
  '@baseType',
  '@schemaLocation',
] as const;

export const CART_ITEM_FIELD_ORDER: readonly string[] = [
  'id',
  'quantity',
  'action',
  'status',
  '@type', // Move @type earlier (after status)
  'product',
  'productOffering',
  'cartItem',
  'itemPrice',
  'itemTotalPrice',
  'cartItemRelationship',
  'itemTerm',
  'note',
  '@baseType',
  '@schemaLocation',
] as const;

export const CART_PRICE_FIELD_ORDER: readonly string[] = [
  '@type', // Type first for polymorphic types
  'name',
  'description',
  'priceType',
  'recurringChargePeriod',
  'recurringChargePeriodLength',
  'unitOfMeasure',
  'productOfferingPrice',
  'price', // Price object (will be reordered internally)
  'priceAlteration', // Price alterations array
  '@baseType',
  '@schemaLocation',
] as const;
