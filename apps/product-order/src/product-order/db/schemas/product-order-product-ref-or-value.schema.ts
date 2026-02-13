import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

import { ProductRefOrValue } from '@commerce/entities';

import { ProductOrderProductPrice } from './product-order-product-price.schema';

@Schema({ _id: false })
export class ProductOrderProductRefOrValue extends ProductRefOrValue {
  @Prop({
    type: [MongooseSchema.Types.Mixed],
    description: 'Nested products (Product references)',
  })
  declare product?: ProductOrderProductRefOrValue[];

  @Prop({
    type: [ProductOrderProductPrice],
    description: 'Product prices',
  })
  declare productPrice?: ProductOrderProductPrice[];
}
