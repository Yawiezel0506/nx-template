import { ApiProperty } from '@nestjs/swagger';

import { PartyRef } from './party-types';
import { BaseEntity } from '../tmf-common';

/**
 * Related party reference or party role reference
 */
export class RelatedPartyRefOrPartyRoleRef extends BaseEntity {
  @ApiProperty({
    description: 'Role',
    required: false,
  })
  role?: string;

  @ApiProperty({
    description: 'Party',
    type: () => [PartyRef],
    required: false,
  })
  party?: PartyRef[];
}
