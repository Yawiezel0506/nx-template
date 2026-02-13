import { ApiProperty } from '@nestjs/swagger';

import { Quantity } from './quantity';
import { TimePeriod } from './time-period';

/**
 * Description of a productTerm linked to this product. This represent a commitment with a duration
 */
export class ProductTerm {
  @ApiProperty({
    description: 'Description of the productTerm',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name of the productTerm',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Duration of the productTerm',
    type: () => Quantity,
    required: false,
  })
  duration?: Quantity;

  @ApiProperty({
    description: 'productTerm validity period',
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
