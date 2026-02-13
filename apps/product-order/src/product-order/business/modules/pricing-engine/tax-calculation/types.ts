import { ProductOrder } from '../../../../db';

/**
 * Context for tax calculation containing order metadata.
 * Used internally within the product-order tax calculation flow.
 */
export interface TaxCalculationContext {
  orderId: string;
  order: ProductOrder;
}
