import { Prop, Schema } from '@nestjs/mongoose';

import { ProductPrice } from '@commerce/entities';

import { ProductOrderPriceAlteration } from './product-order-price-alteration.schema';
import { ProductOrderPrice } from './product-order-price.schema';

@Schema({ _id: false })
export class ProductOrderProductPrice extends ProductPrice {
  @Prop({
    type: ProductOrderPrice,
    required: true,
    description: 'Price structure',
  })
  declare price: ProductOrderPrice;

  @Prop({
    type: [ProductOrderPriceAlteration],
    description: 'Product price alterations',
  })
  declare productPriceAlteration?: ProductOrderPriceAlteration[];
}
