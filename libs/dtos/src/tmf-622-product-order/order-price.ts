import { ApiProperty } from '@nestjs/swagger';

import { ProductOrderPrice } from './product-order-price';
import { ProductOrderPriceAlteration } from './product-order-price-alteration';
import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';
import { BillingAccountRef } from '../tmf-common/billing-account-ref';
import { ProductOfferingPriceRef } from '../tmf-common/product-ref';

/**
 * An amount, usually of money, that represents the actual price paid by the Customer for this item or this order
 */
export class OrderPrice {
  @ApiProperty({
    description:
      'A narrative that explains in detail the semantics of this order item price.',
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
      'A category that describes the price, such as recurring, discount, allowance, penalty, and so forth',
    required: true,
  })
  priceType: string;

  @ApiProperty({
    description: 'Could be month, week...',
    required: false,
  })
  recurringChargePeriod?: string;

  /**
   * TMF Extension Field (not part of TMF622 base specification)
   * The period length of the recurring charge: 1, 2, 3, etc.
   * This field extends the TMF622 specification to provide additional granularity
   * for recurring charge periods beyond what is specified in the base standard.
   */
  @ApiProperty({
    description:
      'TMF Extension: The period length of the recurring charge (e.g., 1, 2, 3). Not part of TMF622 base specification.',
    required: false,
  })
  recurringChargePeriodLength?: number;

  @ApiProperty({
    description: 'Could be minutes, GB...',
    required: false,
  })
  unitOfMeasure?: string;

  @ApiProperty({
    description:
      'A reference to a billing account used for paid the order price charge',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'a structure used to define price amount',
    type: () => ProductOrderPrice,
    required: false,
  })
  price?: ProductOrderPrice;

  @ApiProperty({
    description: 'a strucuture used to describe a price alteration',
    type: () => [ProductOrderPriceAlteration],
    required: false,
  })
  priceAlteration?: ProductOrderPriceAlteration[];

  @ApiProperty({
    description:
      'An amount, usually of money, that is asked for or allowed when a ProductOffering is bought, rented, or leased. The price is valid for a defined period of time.',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  productOfferingPrice?: ProductOfferingPriceRef;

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
