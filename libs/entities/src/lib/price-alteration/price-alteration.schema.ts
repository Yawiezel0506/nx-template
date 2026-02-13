import { Prop, Schema } from '@nestjs/mongoose';

import { Price } from '../price/price.schema';
import { ProductOfferingPriceRef } from '../product-offering-price-ref/product-offering-price-ref.schema';

@Schema({ _id: false })
export class PriceAlteration {
  @Prop({
    type: Number,
    description:
      'Duration during which the alteration applies on the order item price (for instance 2 months free of charge for the recurring charge)',
  })
  applicationDuration?: number;

  @Prop({
    type: String,
    description:
      'A narrative that explains in detail the semantics of this order item price alteration',
  })
  description?: string;

  @Prop({
    type: String,
    description: 'Name of the order item price alteration',
  })
  name?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'A category that describes the price such as recurring, one time and usage',
  })
  priceType: string;

  @Prop({
    type: Number,
    description:
      'Priority level for applying this alteration among all the defined alterations on the order item price',
  })
  priority?: number;

  @Prop({
    type: String,
    description: 'Could be month, week...',
  })
  recurringChargePeriod?: string;

  @Prop({
    type: String,
    description: 'Could be minutes, GB...',
  })
  unitOfMeasure?: string;

  @Prop({
    type: Price,
    required: true,
    description: 'Price structure',
  })
  price: Price;

  @Prop({
    type: ProductOfferingPriceRef,
    description: 'Product offering price reference',
  })
  productOfferingPrice?: ProductOfferingPriceRef;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
  })
  '@schemaLocation'?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the sub-class entity name',
  })
  '@type'?: string;
}
