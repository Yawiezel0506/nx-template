import { ApiProperty } from '@nestjs/swagger';

import { Characteristic as BaseCharacteristic } from '../tmf-common';
import { CharacteristicRelationship } from './characteristic-relationship';

/**
 * Describes a given characteristic of an object or entity through a name/value pair (TMF639-specific - includes characteristicRelationship)
 */
export class Characteristic extends BaseCharacteristic {
  @ApiProperty({
    description: 'Characteristic relationships',
    type: () => [CharacteristicRelationship],
    required: false,
  })
  characteristicRelationship?: CharacteristicRelationship[];
}
