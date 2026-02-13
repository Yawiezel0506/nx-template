import {
  Customer as CustomerDto,
  ITEM_ACTION,
  ProductRefOrValue,
} from '@commerce/dtos';

import { CartItem, ShoppingCart } from '../../../shopping-cart/db';

/**
 * Shopping cart pricing evaluation context.
 * Contains all data needed for POP evaluation in shopping cart flow.
 */
export class PricingEvaluationContext {
  action?: ITEM_ACTION;
  customer?: CustomerDto;
  product: ProductRefOrValue;
  shoppingCart?: ShoppingCart;
  cartItem?: CartItem;
}
