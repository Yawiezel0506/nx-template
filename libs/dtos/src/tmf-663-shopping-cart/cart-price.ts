import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';
import { Price, PriceAlteration } from '../tmf-common/price';
import { ProductOfferingPriceRef } from '../tmf-common/product-ref';

/**
 * An amount, usually of money, that represents the actual price paid by the customer for this item. May represent the total price of the shopping cart or the total of the cart item depending on the relation
 */
export class CartPrice {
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

  // TMF Extension
  @ApiProperty({
    description: 'The period of the recurring charge: 1, 2, 3 ...',
  })
  recurringChargePeriodLength?: number;

  @ApiProperty({
    description: 'Could be minutes, GB...',
    required: false,
  })
  unitOfMeasure?: string;

  @ApiProperty({
    description: 'Price structure',
    type: () => Price,
    required: false,
  })
  price?: Price;

  @ApiProperty({
    description: 'Price alterations',
    type: () => [PriceAlteration],
    required: false,
  })
  priceAlteration?: PriceAlteration[];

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
