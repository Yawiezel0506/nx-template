import { BadRequestException, Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductInventoryClient } from '@commerce/connectX-gateway';
import { ITEM_ACTION, ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

@Injectable()
export class ProductInventoryExistenceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  constructor(
    private readonly productInventoryClient: ProductInventoryClient,
  ) {}

  async validate(
    requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) return;

    const uniqueProductIds = new Set<string>();

    const collectNonAddItems = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        if (item.action !== ITEM_ACTION.ADD) {
          this.validateProductOrderItemAction(item);
          if (item.product?.id) {
            uniqueProductIds.add(item.product.id);
          }
        }

        if (item.productOrderItem?.length) {
          collectNonAddItems(item.productOrderItem);
        }
      });
    };

    collectNonAddItems(requestPayload.productOrderItem);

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

  private validateProductOrderItemAction(item: ProductOrderItem): void {
    if (item.action !== ITEM_ACTION.ADD) {
      if (!item.product) {
        throw new BadRequestException(
          `Product is required when product order item action is '${item.action}'.`,
        );
      }
      if (!item.product.id) {
        throw new BadRequestException(
          `Product ID is required when product order item action is '${item.action}'.`,
        );
      }
    }
  }
}
