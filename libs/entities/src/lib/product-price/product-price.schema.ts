import { Prop, Schema } from '@nestjs/mongoose';

import { BillingAccountRef } from '../billing-account-ref/billing-account-ref.schema';
import { Price } from '../price/price.schema';
import { PriceAlteration } from '../price-alteration/price-alteration.schema';
import { ProductOfferingPriceRef } from '../product-offering-price-ref/product-offering-price-ref.schema';

@Schema({ _id: false })
export class ProductPrice {
  @Prop({
    type: String,
    description:
      'A narrative that explains in detail the semantics of this product price.',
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
      'A category that describes the price, such as recurring, discount, allowance, penalty, and so forth.',
  })
  priceType: string;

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
    type: BillingAccountRef,
    description: 'Billing account reference',
  })
  billingAccount?: BillingAccountRef;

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
    type: [PriceAlteration],
    description: 'Product price alterations',
  })
  productPriceAlteration?: PriceAlteration[];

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
