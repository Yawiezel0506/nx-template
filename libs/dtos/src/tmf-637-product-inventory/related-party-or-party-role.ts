import { ApiProperty } from '@nestjs/swagger';

import { PartyRef, PartyRoleRef, Individual, PartyRole } from './party-types';
import { BaseEntity } from '../tmf-common';

/**
 * Related party or party role (TMF637-specific structure)
 * Uses oneOf union for partyOrPartyRole field
 */
export class RelatedPartyOrPartyRole extends BaseEntity {
  @ApiProperty({
    description: 'Role played by the related entity',
    required: true,
  })
  role: string;

  @ApiProperty({
    description:
      'Party or party role (oneOf: PartyRef | PartyRoleRef | Individual | PartyRole)',
    required: false,
  })
  partyOrPartyRole?: PartyRef | PartyRoleRef | Individual | PartyRole;
}
