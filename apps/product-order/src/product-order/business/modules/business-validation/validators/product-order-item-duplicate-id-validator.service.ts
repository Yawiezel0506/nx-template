import { BadRequestException, Injectable } from '@nestjs/common';

import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';
import { IRequestPayloadValidator } from '@commerce/validators';

@Injectable()
export class ProductOrderItemDuplicateIdValidatorService implements IRequestPayloadValidator<ProductOrder> {
  async validate(
    _requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (
      !requestPayload.productOrderItem ||
      requestPayload.productOrderItem.length === 0
    ) {
      return;
    }

    const productOrderItemIds = new Set<string>();

    const checkDuplicates = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        if (item.id) {
          if (productOrderItemIds.has(item.id)) {
            throw new BadRequestException(
              `Duplicate product order item ID: '${item.id}'. Each product order item must have a unique ID.`,
            );
          }
          productOrderItemIds.add(item.id);
        }

        // Recursively check nested productOrderItem
        if (item.productOrderItem && item.productOrderItem.length > 0) {
          checkDuplicates(item.productOrderItem);
        }
      });
    };

    checkDuplicates(requestPayload.productOrderItem);
  }
}
