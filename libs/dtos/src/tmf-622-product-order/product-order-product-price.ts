import { ApiProperty } from '@nestjs/swagger';

import { ProductOrderPrice } from './product-order-price';
import { ProductOrderPriceAlteration } from './product-order-price-alteration';
import { ProductPrice } from '../tmf-common/product-price';

/**
 * ProductOrder-specific ProductPrice that uses ProductOrderPrice instead of Price.
 * Extends ProductPrice structure but uses ProductOrderPrice for tax support.
 */
export class ProductOrderProductPrice extends ProductPrice {
  @ApiProperty({
    description: 'Price structure',
    type: () => ProductOrderPrice,
    required: true,
  })
  declare price: ProductOrderPrice;

  @ApiProperty({
    description: 'Product price alterations',
    type: () => [ProductOrderPriceAlteration],
    required: false,
  })
  declare productPriceAlteration?: ProductOrderPriceAlteration[];
}
