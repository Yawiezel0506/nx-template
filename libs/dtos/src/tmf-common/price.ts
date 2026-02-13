import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from './base-entity';
import { Money } from './money';
import { ProductOfferingPriceRef } from './product-ref';

/**
 * Provides all amounts (tax included, duty free, tax rate), used currency and percentage to apply for Price Alteration.
 */
export class Price {
  @ApiProperty({
    description: 'Percentage to apply for ProdOfferPriceAlteration',
    required: false,
  })
  percentage?: number;

  @ApiProperty({
    description: 'Tax rate',
    required: false,
  })
  taxRate?: number;

  @ApiProperty({
    description: 'All taxes excluded amount (expressed in the given currency)',
    type: () => Money,
    required: false,
  })
  dutyFreeAmount?: Money;

  @ApiProperty({
    description: 'All taxes included amount (expressed in the given currency)',
    type: () => Money,
    required: false,
  })
  taxIncludedAmount?: Money;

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

/**
 * Is an amount, usually of money, that modifies the price charged for an order item.
 */
export class PriceAlteration {
  @ApiProperty({
    description:
      'Duration during which the alteration applies on the order item price (for instance 2 months free of charge for the recurring charge)',
    required: false,
  })
  applicationDuration?: number;

  @ApiProperty({
    description:
      'A narrative that explains in detail the semantics of this order item price alteration',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name of the order item price alteration',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description:
      'A category that describes the price such as recurring, one time and usage.',
    required: true,
  })
  priceType: string;

  @ApiProperty({
    description:
      'Priority level for applying this alteration among all the defined alterations on the order item price',
    required: false,
  })
  priority?: number;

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
