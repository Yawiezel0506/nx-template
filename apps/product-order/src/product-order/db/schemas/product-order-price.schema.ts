import { Prop, Schema } from '@nestjs/mongoose';

import { Price } from '@commerce/entities';

import { TaxItem } from './tax-item.schema';

@Schema({ _id: false })
export class ProductOrderPrice extends Price {
  @Prop({
    type: [TaxItem],
    description:
      'An amount of money levied on the price of a Product by a legislative body.',
  })
  tax?: TaxItem[];
}
