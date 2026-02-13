import { BadRequestException, Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductInventoryClient } from '@commerce/connectX-gateway';
import { ITEM_ACTION } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

import { CartItem, ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class ProductInventoryExistenceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  constructor(
    private readonly productInventoryClient: ProductInventoryClient,
  ) {}

  async validate(
    requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    const nonAddItems = requestPayload.cartItem.filter(
      (item) => item.action !== ITEM_ACTION.ADD,
    );

    if (nonAddItems.length === 0) return;

    nonAddItems.forEach((item) => {
      this.validateCartItemAction(item);
    });

    const uniqueProductIds = new Set<string>();
    nonAddItems.forEach((item) => {
      if (item.product?.id) {
        uniqueProductIds.add(item.product.id);
      }
    });

    if (uniqueProductIds.size === 0) return;

    const authContext = requestContext.getAuthContext();
    const promises = Array.from(uniqueProductIds).map((id) =>
      this.validateProduct(authContext, id),
    );

    await Promise.all(promises);
  }

  private async validateProduct(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<void> {
    try {
      await this.productInventoryClient.getProductById(authContext, id);
    } catch (error) {
      handleValidationError(error, 'product', id);
    }
  }

  private validateCartItemAction(item: CartItem): void {
    const action = item.action || ITEM_ACTION.ADD;

    if (action !== ITEM_ACTION.ADD) {
      if (!item.product) {
        throw new BadRequestException(
          `Product is required when cart item action is '${action}'.`,
        );
      }
      if (!item.product.id) {
        throw new BadRequestException(
          `Product ID is required when cart item action is '${action}'.`,
        );
      }
    }
  }
}
