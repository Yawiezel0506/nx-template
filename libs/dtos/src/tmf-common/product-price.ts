import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from './base-entity';
import { BillingAccountRef } from './billing-account-ref';
import { Price, PriceAlteration } from './price';
import { ProductOfferingPriceRef } from './product-ref';

/**
 * An amount, usually of money, that represents the actual price paid by a Customer for a purchase, a rent or a lease of a Product. The price is valid for a defined period of time.
 */
export class ProductPrice {
  @ApiProperty({
    description:
      'A narrative that explains in detail the semantics of this product price.',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'A short descriptive name such as "Subscription price".',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description:
      'A category that describes the price, such as recurring, discount, allowance, penalty, and so forth.',
    required: true,
  })
  priceType: string;

  @ApiProperty({
    description: 'Could be month, week...',
    required: false,
  })
  recurringChargePeriod?: string;

  @ApiProperty({
    description: 'Could be minutes, GB...',
    required: false,
  })
  unitOfMeasure?: string;

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Price structure',
    type: () => Price,
    required: true,
  })
  price: Price;

  @ApiProperty({
    description: 'Product offering price reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  productOfferingPrice?: ProductOfferingPriceRef;

  @ApiProperty({
    description: 'Product price alterations',
    type: () => [PriceAlteration],
    required: false,
  })
  productPriceAlteration?: PriceAlteration[];

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
