import { ApiProperty } from '@nestjs/swagger';

import { MediumCharacteristic } from '../tmf-common/medium-characteristic';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Indicates the contact medium that could be used to contact the party.
 */
export class ContactMedium {
  @ApiProperty({
    description:
      'Type of the contact medium, such as: email address, telephone number, postal address',
    required: false,
  })
  mediumType?: string;

  @ApiProperty({
    description: 'If true, indicates that is the preferred contact medium',
    required: false,
  })
  preferred?: boolean;

  @ApiProperty({
    description: 'Any additional characteristic(s) of this contact medium',
    type: () => MediumCharacteristic,
    required: false,
  })
  characteristic?: MediumCharacteristic;

  @ApiProperty({
    description: 'The time period that the contact medium is valid for',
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
