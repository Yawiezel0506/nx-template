import { ApiProperty } from '@nestjs/swagger';

import { BillFormatRefOrValue } from './bill-format-ref-or-value';
import { BillPresentationMediaRefOrValue } from './bill-presentation-media-ref-or-value';
import { BillingCycleSpecificationRefOrValue } from './billing-cycle-specification-ref-or-value';

/**
 * The structure of the bill for party accounts (billing or settlement).
 */
export class BillStructure {
  @ApiProperty({
    description: 'An attachment by value or by reference.',
    type: () => BillingCycleSpecificationRefOrValue,
    required: false,
  })
  cycleSpecification?: BillingCycleSpecificationRefOrValue;

  @ApiProperty({
    description: 'An attachment by value or by reference.',
    type: () => BillFormatRefOrValue,
    required: false,
  })
  format?: BillFormatRefOrValue;

  @ApiProperty({
    description: '',
    type: () => [BillPresentationMediaRefOrValue],
    required: false,
  })
  presentationMedia?: BillPresentationMediaRefOrValue[];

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
