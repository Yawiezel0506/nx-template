import { ApiProperty } from '@nestjs/swagger';

import { Extensible } from './extensible';
import {
  GeographicAddress,
  GeographicLocation,
  GeographicSite,
} from './place-types';
import { EntityRef } from './references';
import { BaseEntity } from '../tmf-common';

/**
 * Related place reference or value (TMF637-specific - uses oneOf union)
 */
export class RelatedPlaceRefOrValue extends BaseEntity {
  @ApiProperty({
    description: 'Role',
    required: false,
  })
  role?: string;

  @ApiProperty({
    description:
      'Place (oneOf: GeographicLocation | GeographicSite | GeographicAddress | Extensible | EntityRef)',
    required: false,
  })
  place?:
    | GeographicLocation
    | GeographicSite
    | GeographicAddress
    | Extensible
    | EntityRef;
}
