import { Prop, Schema } from '@nestjs/mongoose';

import { BillingAccountRef, ProductOfferingPriceRef } from '@commerce/entities';

import { ProductOrderPriceAlteration } from './product-order-price-alteration.schema';
import { ProductOrderPrice } from './product-order-price.schema';

@Schema({ _id: false })
export class OrderPrice {
  @Prop({
    type: String,
    description:
      'A narrative that explains in detail the semantics of this order item price.',
  })
  description?: string;

  @Prop({
    type: String,
    description: 'A short descriptive name such as "Subscription price".',
  })
  name?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'A category that describes the price, such as recurring, discount, allowance, penalty, and so forth (TMF622 mandatory field)',
  })
  priceType: string;

  @Prop({
    type: String,
    description: 'Could be month, week...',
  })
  recurringChargePeriod?: string;

  @Prop({
    type: Number,
    description:
      'TMF Extension: The period length of the recurring charge (e.g., 1, 2, 3). Not part of TMF622 base specification.',
  })
  recurringChargePeriodLength?: number;

  @Prop({
    type: String,
    description: 'Could be minutes, GB...',
  })
  unitOfMeasure?: string;

  @Prop({
    type: BillingAccountRef,
    description:
      'A reference to a billing account used for paid the order price charge',
  })
  billingAccount?: BillingAccountRef;

  @Prop({
    type: ProductOrderPrice,
    description: 'a structure used to define price amount',
  })
  price?: ProductOrderPrice;

  @Prop({
    type: [ProductOrderPriceAlteration],
    description: 'a strucuture used to describe a price alteration',
  })
  priceAlteration?: ProductOrderPriceAlteration[];

  @Prop({
    type: ProductOfferingPriceRef,
    description:
      'An amount, usually of money, that is asked for or allowed when a ProductOffering is bought, rented, or leased. The price is valid for a defined period of time.',
  })
  productOfferingPrice?: ProductOfferingPriceRef;

  @Prop({
    type: Boolean,
    description:
      'TMF Extension: Indicates if the price is tax-inclusive. Determined from ProductOffering TaxInclusive characteristic.',
  })
  isInclusive?: boolean;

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
