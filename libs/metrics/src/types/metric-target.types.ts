export enum MetricTarget {
  PRODUCT_CATALOG = 'product-catalog',
  PRODUCT_INVENTORY = 'product-inventory',
  CUSTOMER_MANAGEMENT = 'customer-management',
  ACCOUNT_MANAGEMENT = 'account-management',
  RESOURCE_INVENTORY = 'resource-inventory',
  SEQUENCES = 'sequences',
  EXIT_POINT = 'exit-point',
  TAX_ENGINE = 'tax-engine',
  SHOPPING_CART = 'shopping-cart',
}

export enum ProductCatalogOperations {
  GET_PRODUCT_OFFERING_BY_ID = 'getProductOfferingById',
  GET_PRODUCT_OFFERING_BY_HREF = 'getProductOfferingByHref',
  GET_PRODUCT_OFFERING_BY_REF = 'getProductOfferingByRef',
  GET_PRODUCT_OFFERING_PRICE_BY_ID = 'getProductOfferingPriceById',
  GET_PRODUCT_OFFERING_PRICE_BY_HREF = 'getProductOfferingPriceByHref',
  GET_PRODUCT_OFFERING_PRICE_BY_REF = 'getProductOfferingPriceByRef',
  GET_PRODUCT_SPECIFICATION_BY_ID = 'getProductSpecificationById',
  GET_PRODUCT_SPECIFICATION_BY_HREF = 'getProductSpecificationByHref',
  GET_PRODUCT_SPECIFICATION_BY_REF = 'getProductSpecificationByRef',
  GET_CHANNEL_BY_ID = 'getChannelById',
  CREATE_PRODUCT_OFFERING_QUALIFICATION = 'createProductOfferingQualification',
  EVALUATE_PLA_BY_ID = 'evaluatePlaById',
  EVALUATE_PLA_BY_HREF = 'evaluatePlaByHref',
  EVALUATE_PLA = 'evaluatePLA',
}

export enum ProductInventoryOperations {
  GET_PRODUCT_BY_ID = 'getProductById',
  GET_PRODUCTS_BY_ID = 'getProductsById',
  LIST_PRODUCTS = 'listProducts',
}

export enum CustomerManagementOperations {
  GET_CUSTOMER_BY_ID = 'getCustomerById',
  SEARCH_CUSTOMERS = 'searchCustomers',
}

export enum AccountManagementOperations {
  GET_BILLING_ACCOUNT_BY_ID = 'getBillingAccountById',
}

export enum ResourceInventoryOperations {
  GET_RESOURCE_BY_ID = 'getResourceById',
}

export enum SequencesOperations {
  GET_NEXT = 'getNext',
}

export enum ExitPointOperations {
  INVOKE_EXIT_POINT = 'invokeExitPoint',
}

export enum TaxEngineOperations {
  CALCULATE_TAX = 'calculateTax',
}

export enum ShoppingCartOperations {
  GET_SHOPPING_CART_BY_ID = 'getShoppingCartById',
}

export const MetricOperation = {
  [MetricTarget.PRODUCT_CATALOG]: ProductCatalogOperations,
  [MetricTarget.PRODUCT_INVENTORY]: ProductInventoryOperations,
  [MetricTarget.CUSTOMER_MANAGEMENT]: CustomerManagementOperations,
  [MetricTarget.ACCOUNT_MANAGEMENT]: AccountManagementOperations,
  [MetricTarget.RESOURCE_INVENTORY]: ResourceInventoryOperations,
  [MetricTarget.SEQUENCES]: SequencesOperations,
  [MetricTarget.EXIT_POINT]: ExitPointOperations,
  [MetricTarget.TAX_ENGINE]: TaxEngineOperations,
  [MetricTarget.SHOPPING_CART]: ShoppingCartOperations,
} as const;

export type MetricOperationType<T extends MetricTarget> =
  (typeof MetricOperation)[T];
