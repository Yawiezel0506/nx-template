import { Injectable } from '@nestjs/common';

import { flatMapDeep } from 'lodash';

import { CommerceLogger, createLogger } from '@commerce/logger';

import { OrderPrice, ProductOrder, ProductOrderItem } from '../../../../db';

export interface OrderPriceWithQuantity {
  orderPrice: OrderPrice;
  quantity?: number;
}

@Injectable()
export class TaxPriceExtractorService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(TaxPriceExtractorService.name);
  }

  /**
   * Extracts all itemPrices from the order with their associated quantities.
   * Returns OrderPrice references along with the item quantity for tax calculation.
   */
  extractItemPrices(productOrder: ProductOrder): OrderPriceWithQuantity[] {
    const itemPrices: OrderPriceWithQuantity[] = [];

    // Flatten all items (including nested productOrderItem)
    const allItems = this.flattenItems(productOrder.productOrderItem || []);

    allItems.forEach((item) => {
      if (!item.itemPrice?.length) {
        return;
      }

      const quantity = item.quantity;

      item.itemPrice.forEach((orderPrice) => {
        if (!orderPrice.price) {
          this.logger.silly('Skipping itemPrice without price object', {
            itemId: item.id,
          });
          return;
        }

        itemPrices.push({
          orderPrice,
          quantity,
        });
      });
    });

    this.logger.silly('Extracted itemPrices for tax calculation', {
      totalPrices: itemPrices.length,
      itemCount: allItems.length,
    });

    return itemPrices;
  }

  /**
   * Flattens nested productOrderItem structure into a single array.
   */
  private flattenItems(items: ProductOrderItem[]): ProductOrderItem[] {
    return flatMapDeep(items, (item) => [
      item,
      ...(item.productOrderItem
        ? this.flattenItems(item.productOrderItem)
        : []),
    ]);
  }
}
