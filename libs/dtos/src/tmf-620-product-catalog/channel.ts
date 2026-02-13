import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';

/**
 * Channel: A channel defines the medium through which a product offering is made available to customers.
 * Based on TMF620 Product Catalog Management API.
 */
export class Channel extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier for this particular channel',
    required: true,
    example: '4aafacbd-11ff-4dc8-b445-305f2215715f',
  })
  id: string;

  @ApiProperty({
    description: 'URI for this Channel',
    required: true,
    example: 'http://host/channel/4aafacbd-11ff-4dc8-b445-305f2215715f',
  })
  href: string;

  @ApiProperty({
    description: 'The name for this particular channel',
    required: true,
  })
  name: string;

  @ApiProperty({
    description: 'Descriptive explanation of what the channel is about',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description:
      'Channel type, one of "SalesChannel", "ExternalPaymentProvider"',
    required: false,
    default: 'Channel',
  })
  declare '@type'?: string;

  @ApiProperty({
    description: 'if true, channel is disabled for the tenant',
    required: false,
  })
  disabled?: boolean;

  @ApiProperty({
    description: 'The date and time that the channel was last updated',
    format: 'date-time',
    required: false,
  })
  lastUpdate?: string;

  @ApiProperty({
    description: 'The principal id of the requestor',
    required: false,
  })
  lastUpdatedBy?: string;

  // Additional properties may be present in API responses
  // TypeScript's structural typing allows additional properties
}
