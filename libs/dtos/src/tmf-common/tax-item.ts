import { ApiProperty } from '@nestjs/swagger';

import { Money } from './money';

/**
 * A tax item is created for each tax rate and tax type used in the bill.
 */
export class TaxItem {
  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description:
      'When sub-classing, this defines the sub-class Extensible name',
    required: false,
  })
  '@type'?: string;

  @ApiProperty({
    description: 'Hyperlink reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'A base / value business entity used to represent money',
    type: () => Money,
    required: false,
  })
  taxAmount?: Money;

  @ApiProperty({
    description:
      "Tax category. To explicitly define a non-taxable POP, 'Non-taxable' taxCategory is used.",
    required: false,
  })
  taxCategory?: string;

  @ApiProperty({
    description: 'Applied rate of the tax',
    required: false,
  })
  taxRate?: number;

  @ApiProperty({
    description: 'Name of the tax',
    required: false,
  })
  taxName?: string;
}
