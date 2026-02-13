import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Contact medium (TMF637-specific structure)
 * Internal use only - not exported from module index to avoid conflict with tmf-663-shopping-cart
 */
export class ContactMedium637 extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Preferred',
    required: false,
  })
  preferred?: boolean;

  @ApiProperty({
    description: 'Contact type',
    required: false,
  })
  contactType?: string;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}
