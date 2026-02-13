import { ApiProperty } from '@nestjs/swagger';

import { TimePeriod } from '../tmf-common/time-period';

/**
 * Proof of freedom from taxes imposed by a taxing jurisdiction.
 */
export class AccountTaxExemption {
  @ApiProperty({
    description:
      'Identifier of a document that shows proof of exemption from taxes for the taxing jurisdiction',
    required: false,
  })
  certificateNumber?: string;

  @ApiProperty({
    description: 'Name of the taxing jurisdiction for which taxes are exempt',
    required: true,
  })
  issuingJurisdiction: string;

  @ApiProperty({
    description: 'Reason of the tax exemption',
    required: false,
  })
  reason?: string;

  @ApiProperty({
    description: 'Period for which the exemption is valid',
    type: () => TimePeriod,
    required: true,
  })
  validFor: TimePeriod;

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
