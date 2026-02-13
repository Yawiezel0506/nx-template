import { MetricTarget } from './metric-target.types';

export enum ProductCatalogResources {
  CHANNEL_ID = '/channel/{id}',
  PRODUCT_OFFERING_ID = '/productOffering/{id}',
  PRODUCT_OFFERING_PRICE_ID = '/productOfferingPrice/{id}',
  PRODUCT_SPECIFICATION_ID = '/productSpecification/{id}',
  PRODUCT_OFFERING_QUALIFICATION = '/productOfferingQualification',
  PRICING_LOGIC_ALGORITHM_ID = '/pricing-logic-algorithm/{id}',
  PRICING_LOGIC_ALGORITHM = '/pricing-logic-algorithm',
}

export enum ProductInventoryResources {
  PRODUCT_ID = '/product/{id}',
  PRODUCTS = '/products',
}

export enum CustomerManagementResources {
  CUSTOMER_ID = '/customer/{id}',
  CUSTOMER = '/customer',
}

export enum AccountManagementResources {
  BILLING_ACCOUNT_ID = '/billing-account/{id}',
}

export enum ResourceInventoryResources {
  RESOURCE_ID = '/resource/{id}',
}

export enum SequencesResources {
  SEQ_NEXT = '/seq/{tenantId}/{sequenceId}/next',
}

export enum ExitPointResources {
  EXIT_POINT_INVOKE = '/exitPoint/invoke',
}

export enum TaxEngineResources {
  TAX_CALCULATE = '/tax/calculate',
}

export enum ShoppingCartResources {
  SHOPPING_CART_ID = '/shoppingCart/{id}',
}

export const MetricResource = {
  [MetricTarget.PRODUCT_CATALOG]: ProductCatalogResources,
  [MetricTarget.PRODUCT_INVENTORY]: ProductInventoryResources,
  [MetricTarget.CUSTOMER_MANAGEMENT]: CustomerManagementResources,
  [MetricTarget.ACCOUNT_MANAGEMENT]: AccountManagementResources,
  [MetricTarget.RESOURCE_INVENTORY]: ResourceInventoryResources,
  [MetricTarget.SEQUENCES]: SequencesResources,
  [MetricTarget.EXIT_POINT]: ExitPointResources,
  [MetricTarget.TAX_ENGINE]: TaxEngineResources,
  [MetricTarget.SHOPPING_CART]: ShoppingCartResources,
} as const;

export type MetricResourceType<T extends MetricTarget> =
  (typeof MetricResource)[T][keyof (typeof MetricResource)[T]];
