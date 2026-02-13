import { ApiProperty } from '@nestjs/swagger';

import { Quantity } from '../tmf-common/quantity';

/**
 * Description of a productTerm linked to this orderItem. This represent a commitment with a duration
 */
export class OrderTerm {
  @ApiProperty({
    description: 'Description of the productOrderTerm',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name of the productOrderTerm',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Duration of the productOrderTerm',
    type: () => Quantity,
    required: false,
  })
  duration?: Quantity;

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
