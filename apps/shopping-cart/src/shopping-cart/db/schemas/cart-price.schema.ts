import { Prop, Schema } from '@nestjs/mongoose';

import { PriceAlteration, ProductOfferingPriceRef } from '@commerce/entities';

import { CartPriceEntity } from './cart-price-entity.schema';

@Schema({ _id: false })
export class CartPrice {
  @Prop({
    type: String,
    description:
      'A narrative that explains in detail the semantics of this order item price',
  })
  description?: string;

  @Prop({
    type: String,
    description: 'A short descriptive name such as "Subscription price"',
  })
  name?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'A category that describes the price, such as recurring, discount, allowance, penalty, and so forth (TMF663 mandatory field)',
  })
  priceType: string;

  @Prop({
    type: String,
    description: 'Could be month, week...',
  })
  recurringChargePeriod?: string;

  @Prop({
    type: Number,
    description: 'The period of the recurring charge: 1, 2, 3 ...',
  })
  recurringChargePeriodLength?: number;

  @Prop({
    type: String,
    description: 'Could be minutes, GB...',
  })
  unitOfMeasure?: string;

  @Prop({
    type: CartPriceEntity,
    description: 'Price structure',
  })
  price?: CartPriceEntity;

  @Prop({
    type: [PriceAlteration],
    description: 'Price alterations',
  })
  priceAlteration?: PriceAlteration[];

  @Prop({
    type: ProductOfferingPriceRef,
    description:
      'An amount, usually of money, that is asked for or allowed when a ProductOffering is bought, rented, or leased. The price is valid for a defined period of time',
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
