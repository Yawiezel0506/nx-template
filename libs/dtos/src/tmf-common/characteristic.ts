import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from './base-entity';

/**
 * Describes a given characteristic of an object or entity through a name/value pair.
 */
export class Characteristic extends BaseEntity {
  @ApiProperty({
    description: 'Name of the characteristic',
    required: true,
  })
  name: string;

  @ApiProperty({
    description: 'Data type of the value of the characteristic',
    required: false,
  })
  valueType?: string;

  @ApiProperty({
    description: 'The value of the characteristic',
    required: true,
  })
  value: unknown;
}
