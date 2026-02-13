// Field order constants organized logically:
// 1. Simple fields (id, href, @type, basic properties)
// 2. Product-related fields
// 3. Items (nested items)
// 4. Totals (prices)
// 5. Other/recursive fields (relationships, notes, terms, etc.)
// 6. Metadata (@baseType, @schemaLocation)

export const PRODUCT_ORDER_FIELD_ORDER: readonly string[] = [
  'id',
  'href',
  '@type',
  'cancellationDate',
  'cancellationReason',
  'category',
  'completionDate',
  'description',
  'expectedCompletionDate',
  'externalId',
  'notificationContact',
  'orderDate',
  'priority',
  'requestedCompletionDate',
  'requestedStartDate',
  'state',
  'productOfferingQualification',
  'productOrderItem',
  'orderTotalPrice',
  'agreement',
  'billingAccount',
  'channel',
  'note',
  'payment',
  'quote',
  'relatedParty',
  '@baseType',
  '@schemaLocation',
] as const;

export const PRODUCT_ORDER_ITEM_FIELD_ORDER: readonly string[] = [
  'id',
  'quantity',
  'action',
  'state',
  '@type', // Move @type earlier
  'product',
  'productOffering',
  'productOfferingQualificationItem',
  'qualification',
  'quoteItem',
  'productOrderItem',
  'itemPrice',
  'itemTotalPrice',
  'appointment',
  'billingAccount',
  'itemTerm',
  'payment',
  'productOrderItemRelationship',
  '@baseType',
  '@schemaLocation',
] as const;

export const ORDER_PRICE_FIELD_ORDER: readonly string[] = [
  '@type', // Type first
  'name',
  'description',
  'priceType',
  'recurringChargePeriod',
  'recurringChargePeriodLength',
  'unitOfMeasure',
  'billingAccount',
  'productOfferingPrice',
  'price', // Price object (will be reordered internally)
  'priceAlteration', // Price alterations array
  '@baseType',
  '@schemaLocation',
] as const;

export const CANCEL_PRODUCT_ORDER_FIELD_ORDER: readonly string[] = [
  'id',
  'href',
  '@type',
  'cancellationReason',
  'effectiveCancellationDate',
  'requestedCancellationDate',
  'productOrder',
  'state',
  '@baseType',
  '@schemaLocation',
] as const;
