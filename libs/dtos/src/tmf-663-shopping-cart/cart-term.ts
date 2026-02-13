import { ApiProperty } from '@nestjs/swagger';

import { Quantity } from '../tmf-common/quantity';

/**
 * Cart term structure
 */
export class CartTerm {
  @ApiProperty({
    description: 'Description of the cart term',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name of the cart term',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Duration of the cart term',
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
