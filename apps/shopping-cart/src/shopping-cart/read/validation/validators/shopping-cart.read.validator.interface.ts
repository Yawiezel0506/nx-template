import type { ShoppingCart } from '@commerce/dtos';

export interface IShoppingCartReadValidator {
  validate(shoppingCart: ShoppingCart): void;
}
