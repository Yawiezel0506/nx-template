import { ApiProperty } from '@nestjs/swagger';

import { AccountRef } from './account-ref';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Significant connection between accounts. For instance, an aggregating account for a list of shop branches each having its own billing account.
 */
export class AccountRelationship {
  @ApiProperty({
    description:
      'Account reference. A account may be a party account or a financial account.',
    type: () => AccountRef,
    required: false,
  })
  account?: AccountRef;

  @ApiProperty({
    description: 'Type of relationship',
    required: true,
  })
  relationshipType: string;

  @ApiProperty({
    description: 'Validity period of that relationship',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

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
