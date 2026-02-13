import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from './base-entity';

/**
 * Used when an API throws an Error, typically with a HTTP error response-code (3xx, 4xx, 5xx)
 */
export class Error extends BaseEntity {
  @ApiProperty({
    description:
      'Application relevant detail, defined in the API or a common list.',
    required: true,
  })
  code: string;

  @ApiProperty({
    description:
      'Explanation of the reason for the error which can be shown to a client user.',
    required: true,
  })
  reason: string;

  @ApiProperty({
    description:
      'More details and corrective actions related to the error which can be shown to a client user.',
    required: false,
  })
  message?: string;

  @ApiProperty({
    description: 'HTTP Error code extension',
    required: false,
  })
  status?: string;

  @ApiProperty({
    description: 'URI of documentation describing the error.',
    required: false,
  })
  referenceError?: string;
}
