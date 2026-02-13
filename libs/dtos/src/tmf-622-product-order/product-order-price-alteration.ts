import { ApiProperty } from '@nestjs/swagger';

import { ProductOrderPrice } from './product-order-price';
import { PriceAlteration } from '../tmf-common/price';

/**
 * ProductOrder-specific PriceAlteration that uses ProductOrderPrice instead of Price.
 * Extends PriceAlteration structure but uses ProductOrderPrice for tax support.
 */
export class ProductOrderPriceAlteration extends PriceAlteration {
  @ApiProperty({
    description: 'Price structure',
    type: () => ProductOrderPrice,
    required: true,
  })
  declare price: ProductOrderPrice;
}
