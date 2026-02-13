import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';
import { Money } from '../tmf-common/money';

/**
 * Tax item
 */
export class TaxItem extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Tax rate',
    required: false,
  })
  taxRate?: number;

  @ApiProperty({
    description: 'Tax amount',
    type: () => Money,
    required: false,
  })
  taxAmount?: Money;

  @ApiProperty({
    description: 'Tax category',
    required: false,
  })
  taxCategory?: string;

  @ApiProperty({
    description: 'Dictionary',
    required: false,
  })
  dictionary?: unknown;

  @ApiProperty({
    description: 'Tax name',
    required: false,
  })
  taxName?: string;
}

/**
 * Price with tax items (TMF637-specific)
 */
export class PriceWithTax extends BaseEntity {
  @ApiProperty({
    description: 'Percentage',
    required: false,
  })
  percentage?: number;

  @ApiProperty({
    description: 'Tax rate',
    required: false,
  })
  taxRate?: number;

  @ApiProperty({
    description: 'Duty free amount',
    type: () => Money,
    required: false,
  })
  dutyFreeAmount?: Money;

  @ApiProperty({
    description: 'Tax included amount',
    type: () => Money,
    required: false,
  })
  taxIncludedAmount?: Money;

  @ApiProperty({
    description: 'Tax items',
    type: () => [TaxItem],
    required: false,
  })
  tax?: TaxItem[];
}

export { ProductPrice } from './product-price';
