import { BadRequestException, Injectable } from '@nestjs/common';

import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';
import { IRequestPayloadValidator } from '@commerce/validators';

@Injectable()
export class ProductOrderItemRelationshipValidatorService implements IRequestPayloadValidator<ProductOrder> {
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

    // Collect all product order item IDs (including nested items)
    const productOrderItemIds = this.collectProductOrderItemIds(
      requestPayload.productOrderItem,
    );

    // Validate all relationships
    this.validateRelationships(
      requestPayload.productOrderItem,
      productOrderItemIds,
    );
  }

  /**
   * Recursively collect all product order item IDs from the product order
   * @param items - Array of product order items (can be nested)
   * @returns Set of all product order item IDs
   */
  private collectProductOrderItemIds(items: ProductOrderItem[]): Set<string> {
    const ids = new Set<string>();

    items.forEach((item) => {
      if (item.id) {
        ids.add(item.id);
      }

      // Recursively collect IDs from nested product order items
      if (item.productOrderItem && item.productOrderItem.length > 0) {
        const nestedIds = this.collectProductOrderItemIds(
          item.productOrderItem,
        );
        nestedIds.forEach((id) => ids.add(id));
      }
    });

    return ids;
  }

  /**
   * Validate that all product order item relationships reference existing product order items
   * @param items - Array of product order items (can be nested)
   * @param productOrderItemIds - Set of all valid product order item IDs
   */
  private validateRelationships(
    items: ProductOrderItem[],
    productOrderItemIds: Set<string>,
  ): void {
    items.forEach((item) => {
      // Validate relationships for current item
      if (
        item.productOrderItemRelationship &&
        item.productOrderItemRelationship.length > 0
      ) {
        item.productOrderItemRelationship.forEach((relationship) => {
          if (relationship.id) {
            if (!productOrderItemIds.has(relationship.id)) {
              throw new BadRequestException(
                `Product order item relationship references non-existent product order item ID: '${relationship.id}'`,
              );
            }
          }
        });
      }

      // Recursively validate relationships in nested product order items
      if (item.productOrderItem && item.productOrderItem.length > 0) {
        this.validateRelationships(item.productOrderItem, productOrderItemIds);
      }
    });
  }
}
