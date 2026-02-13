import { Prop, Schema } from '@nestjs/mongoose';

import { PriceAlteration } from '@commerce/entities';

import { ProductOrderPrice } from './product-order-price.schema';

@Schema({ _id: false })
export class ProductOrderPriceAlteration extends PriceAlteration {
  @Prop({
    type: ProductOrderPrice,
    required: true,
    description: 'Price structure',
  })
  declare price: ProductOrderPrice;
}
