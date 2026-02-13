import { ApiProperty } from '@nestjs/swagger';

/**
 * A detailed description of the way in which a bill is presented.
 */
export class BillFormat {
  @ApiProperty({
    description: 'An explanatory text for this bill format',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Reference of the bill format',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier of the bill format',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'A short descriptive name',
    required: false,
  })
  name?: string;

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
