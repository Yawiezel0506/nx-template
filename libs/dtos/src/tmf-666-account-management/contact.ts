import { ApiProperty } from '@nestjs/swagger';

import { ContactMedium } from '../tmf-663-shopping-cart/contact-medium';
import { RelatedParty } from '../tmf-common/related-party';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * An individual or an organization used as a contact point for a given account and accessed via some contact medium.
 */
export class Contact {
  @ApiProperty({
    description:
      'Indicates the contact medium that could be used to contact the party',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'A displayable name for that contact',
    required: false,
  })
  contactName?: string;

  @ApiProperty({
    description: 'Type of contact (primary, secondary...)',
    required: true,
  })
  contactType: string;

  @ApiProperty({
    description:
      'Identifies what kind of party role type is linked to the contact (a account manager...)',
    required: false,
  })
  partyRoleType?: string;

  @ApiProperty({
    description:
      'Related Entity reference. A related party defines party or party role linked to a specific entity.',
    type: () => RelatedParty,
    required: false,
  })
  relatedParty?: RelatedParty;

  @ApiProperty({
    description: 'Validity period of that contact',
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
