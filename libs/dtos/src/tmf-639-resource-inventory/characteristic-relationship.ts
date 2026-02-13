import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';

/**
 * Another Characteristic that is related to the current Characteristic
 */
export class CharacteristicRelationship extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier of the characteristic',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'The type of relationship',
    required: false,
  })
  relationshipType?: string;
}
