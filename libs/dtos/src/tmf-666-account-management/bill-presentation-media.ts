import { ApiProperty } from '@nestjs/swagger';

/**
 * A mean of communicating a bill, supported by the associated bill format. For example, post mail, email, web page.
 */
export class BillPresentationMedia {
  @ApiProperty({
    description: 'An explanatory text describing this bill presentation media',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Reference of the bill presentation media',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier of the bill presentation media',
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
