import { Injectable } from '@nestjs/common';

import { ITEM_ACTION } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ProductPriceToOrderPriceMapper } from './product-price-to-order-price.mapper';
import { ProductOrder, ProductOrderItem } from '../../../../db';

/**
 * Initializes itemPrice on order items from product.productPrice.
 */
@Injectable()
export class ItemPriceInitializer {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productPriceToOrderPriceMapper: ProductPriceToOrderPriceMapper,
  ) {
    this.logger = createLogger(ItemPriceInitializer.name);
  }

  initializeItemPrices(productOrder: ProductOrder): void {
    if (!productOrder.productOrderItem?.length) {
      return;
    }

    productOrder.productOrderItem.forEach((item) => {
      this.initializeItemPrice(item, productOrder.id);
    });
  }

  private initializeItemPrice(item: ProductOrderItem, orderId?: string): void {
    if (item.product?.productPrice && item.product.productPrice.length > 0) {
      item.itemPrice = this.productPriceToOrderPriceMapper.mapMany(
        item.product.productPrice,
      );
    } else if (item.action === ITEM_ACTION.DELETE) {
      this.logger.debug(
        'No productPrice found for DELETE item - itemPrice will not be set',
        {
          itemId: item.id,
          orderId,
        },
      );
    } else {
      this.logger.silly('No productPrice found for product order item', {
        itemId: item.id,
        orderId,
      });
    }
  }
}
