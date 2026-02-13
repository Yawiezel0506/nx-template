import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';

/**
 * Characteristic relationship
 */
export class CharacteristicRelationship extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Relationship type',
    required: true,
  })
  relationshipType: string;
}

/**
 * Characteristic (TMF637-specific - includes id and characteristicRelationship)
 */
export class Characteristic extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Name of the characteristic',
    required: true,
  })
  name: string;

  @ApiProperty({
    description: 'Value type',
    required: false,
  })
  valueType?: string;

  @ApiProperty({
    description: 'The value of the characteristic',
    required: true,
  })
  value: unknown;

  @ApiProperty({
    description: 'Characteristic relationships',
    type: () => [CharacteristicRelationship],
    required: false,
  })
  characteristicRelationship?: CharacteristicRelationship[];
}
